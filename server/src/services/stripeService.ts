import { BankAccount } from "./../models/payoutModel";
import {
  CreatePaymentParams,
  CreateSetupIntentParams,
  UpdatePaymentIntentParams,
} from "./types/stripeServiceTypes";
import { Stripe } from "stripe";
import { IUser } from "../interfaces/user";
import { ICardDetails, IPayment } from "../interfaces/payment";
import Log from "../utils/Log";
import {
  ALL_INDIVIDUAL_COMPANY_STRUCTURE,
  PayoutInfoBuisnessType,
  PayoutInfoStructure,
} from "../interfaces/payout";
import { CardDetails } from "../models/paymentModel";

const getStripe = () => {
  const sk = process.env.STRIPE_SECRET_KEY;

  if (!sk) throw new Error(`Missing secret key`);

  return new Stripe(sk);
};

const createCustomer = async (user: IUser) => {
  const stripe = getStripe();

  const customer = await stripe.customers.create({
    name: `${user.firstName} ${user.lastName}`,
    email: user.email,
    phone: user.phone,
    metadata: {
      userId: user.userId,
      userName: user.userName,
    },
  });

  return customer.id;
};

const createConnectAccountCompany = (
  user: IUser,
  data: {
    buisnessType: PayoutInfoBuisnessType;
    taxId: string;
    structure?: PayoutInfoStructure;
    companyName?: string;
    companyUrl?: string;
  }
) => {
  const isIndividualCompany = structureIsIndividualCompany(data.structure);
  let company: Stripe.AccountCreateParams.Company | undefined = undefined;

  // Set the settings needed for a user to sign up for a connect account with a
  // buisness type of individual
  if (data.buisnessType === PayoutInfoBuisnessType.Individual) {
    company = {
      name: `Pokopala Organizer - ${user.userName}`,
      structure: data.structure,
    };
  }

  if (data.structure && data.structure.length !== 0) {
    // Sign up a connect account with settings needed for a individual company structure
    if (isIndividualCompany && data.companyName) {
      company = {
        name: data.companyName,
        structure: data.structure,
      };
    }

    // Sign up a connect account with settings needed for any other structure
    if (
      !ALL_INDIVIDUAL_COMPANY_STRUCTURE.includes(data.structure) &&
      data.companyName
    ) {
      company = {
        name: data.companyName,
        tax_id: data.taxId,
        structure: data.structure,
      };
    }
  }

  return company;
};

const createConnectAccountIndividual = (
  user: IUser,
  data: {
    buisnessType: PayoutInfoBuisnessType;
    taxId: string;
    structure?: PayoutInfoStructure;
    companyName?: string;
    companyUrl?: string;
  }
) => {
  const dob = new Date(user.dob);
  let individual: Stripe.AccountCreateParams.Individual | undefined = undefined;

  // Set the settings needed for a user to sign up for a connect account with a
  // buisness type of individual
  if (data.buisnessType === PayoutInfoBuisnessType.Individual) {
    individual = {
      ssn_last_4: data.taxId,
      first_name: user.firstName,
      last_name: user.lastName,

      email: user.email,

      dob: {
        month: dob.getMonth() + 1,
        day: dob.getDate(),
        year: dob.getFullYear(),
      },
    };
  }

  return individual;
};

const structureIsIndividualCompany = (structure?: PayoutInfoStructure | "") =>
  structure && ALL_INDIVIDUAL_COMPANY_STRUCTURE.includes(structure)
    ? true
    : false;

const createConnectUser = async (
  user: IUser,
  data: {
    buisnessType: PayoutInfoBuisnessType;
    taxId: string;
    ip: string;
    structure?: PayoutInfoStructure;
    companyName?: string;
    companyUrl?: string;
  }
) => {
  const stripe = getStripe();
  const url =
    data.companyUrl && data.companyUrl.length > 0
      ? data.companyUrl
      : "http://Pokopala.com"; // TODO change to final deployed website url

  let individual: Stripe.AccountCreateParams.Individual | undefined =
    createConnectAccountIndividual(user, data);
  let company: Stripe.AccountCreateParams.Company | undefined =
    createConnectAccountCompany(user, data);

  const isIndividualCompany = structureIsIndividualCompany(data.structure);

  const connectAccount = await stripe.accounts.create({
    business_type: data.buisnessType,
    business_profile: {
      url,
    },
    tos_acceptance: {
      date: Math.round(new Date().getTime() / 1000),
      ip: data.ip,
    },

    country: "US",
    settings: {
      payouts: {
        schedule: {
          interval: "manual",
        },
      },
    },
    controller: {
      requirement_collection: "application",
      stripe_dashboard: {
        type: "none",
      },
      fees: {
        payer: "application",
      },
      losses: {
        payments: "application",
      },
    },
    capabilities: {
      transfers: {
        requested: true,
      },
    },

    individual,
    company,
  });

  if (isIndividualCompany) {
    await createConnectRepresentative({
      user,
      connectId: connectAccount.id,
      taxId: data.taxId,
    });
  }

  return connectAccount.id;
};

const updateConnectUser = async (
  user: IUser,
  data: {
    ip: string;
    buisnessType: PayoutInfoBuisnessType;
    taxId: string;
    structure?: PayoutInfoStructure;
    companyName?: string;
    companyUrl?: string;
  }
) => {
  const stripe = getStripe();

  const url =
    data.companyUrl && data.companyUrl.length > 0
      ? data.companyUrl
      : "http://Pokopala.com"; // TODO change to final deployed website url

  const individual = createConnectAccountIndividual(user, data);
  let company = createConnectAccountCompany(user, data);

  if (individual && !company) {
    company = {};
  }

  const isIndividualCompany = structureIsIndividualCompany(data.structure);
  const oldIndividualCompany = structureIsIndividualCompany(
    user.payoutInfo.structure
  );
  const oldIndividual =
    user.payoutInfo.buisnessType === PayoutInfoBuisnessType.Individual;

  const connectAccount = await stripe.accounts.update(
    user.payoutInfo.connectId,
    {
      business_type: data.buisnessType,
      business_profile: {
        url,
      },
      tos_acceptance: {
        date: Math.round(new Date().getTime() / 1000),
        ip: data.ip,
      },

      company,
      individual,
    }
  );

  if ((oldIndividualCompany || oldIndividual) && isIndividualCompany) {
    // Edit rep
    Log.green(`Editing Rep`);
    editConnectRepresentative(user, data.taxId);
  }

  if ((oldIndividualCompany || oldIndividual) && !isIndividualCompany) {
    // Remove rep
    Log.green(`Removing Rep`);
    removeConnectRepresentative(user);
  }

  // Not sure we ever need to create a new rep
  if (!oldIndividualCompany && !oldIndividual && isIndividualCompany) {
    // Add rep
    Log.green(`Creating Rep`);
    await createConnectRepresentative({
      user,
      connectId: connectAccount.id,
      taxId: data.taxId,
    });
  }
};

const createConnectRepresentative = async ({
  user,
  connectId,
  taxId,
}: {
  user: IUser;
  connectId: string;
  taxId: string;
}) => {
  const stripe = getStripe();
  const dob = new Date(user.dob);

  const params = {
    first_name: user.firstName,
    last_name: user.lastName,
    email: user.email,
    dob: {
      month: dob.getMonth() + 1,
      day: dob.getDate(),
      year: dob.getFullYear(),
    },
    ssn_last_4: taxId,
    relationship: {
      representative: true,
    },
  };

  Log.purple(Log.json(params));

  await stripe.accounts.createPerson(connectId, params);

  Log.green(`Rep Created`);
};

const removeConnectRepresentative = async (user: IUser) => {
  const stripe = getStripe();

  const person = await getConnectAccountRepresentative(user);

  if (person)
    await stripe.accounts.deletePerson(user.payoutInfo.connectId, person.id);
};

const editConnectRepresentative = async (user: IUser, taxId: string) => {
  const stripe = getStripe();
  const dob = new Date(user.dob);

  const person = await getConnectAccountRepresentative(user);

  if (!person) return;

  await stripe.accounts.updatePerson(user.payoutInfo.connectId, person.id, {
    first_name: user.firstName,
    last_name: user.lastName,
    email: user.email,
    dob: {
      month: dob.getMonth(),
      day: dob.getDate(),
      year: dob.getFullYear(),
    },
    ssn_last_4: taxId,
    relationship: {
      representative: true,
    },
  });
};

const getConnectAccountRepresentative = async (user: IUser) => {
  const stripe = getStripe();

  const people = await stripe.accounts.listPersons(user.payoutInfo.connectId, {
    relationship: {
      representative: true,
    },
  });

  if (people.data.length > 0) return people.data[0];

  return undefined;
};

const createPaymentIntent = async ({
  customerId,
  pricing,
  paymentMethodId,
  connectId,
  metaData,
}: CreatePaymentParams) => {
  const stripe = getStripe();

  const paymentIntent = await stripe.paymentIntents.create({
    // Okay to floor here because we turn $1.23 into 123
    // So if we got something like $1.245 (should not happen) it should turn to 124
    amount: Math.floor(pricing.total * 100),
    currency: "usd",

    // Makes sure that the card used to pay is not saved to the customers
    // account when not using a previously saved payment method
    customer: paymentMethodId ? customerId : undefined,

    // Ensure organizer gets paid
    transfer_data: {
      destination: connectId,

      // Ensure PKP fee is collected
      amount: Math.floor(pricing.original * 100),
    },

    setup_future_usage: "on_session",
    capture_method: "automatic",
    off_session: false,
    confirm: false,

    payment_method: paymentMethodId,

    automatic_payment_methods: {
      enabled: true,
      allow_redirects: "never",
    },

    metadata: metaData,
  });

  if (!paymentIntent.client_secret)
    throw new Error(`Invalid payment intent response`);

  return {
    clientSecret: paymentIntent.client_secret,
    paymentIntentId: paymentIntent.id,
  };
};

const createSetupIntent = async ({
  customerId,
}: CreateSetupIntentParams): Promise<string> => {
  const stripe = getStripe();
  const setupIntent = await stripe.setupIntents.create({
    customer: customerId,
    usage: "on_session",

    automatic_payment_methods: {
      enabled: true,
      allow_redirects: "never",
    },
    // confirm: true,
    // return_url: "https://gmail.com", // TODO
  });

  if (!setupIntent.client_secret)
    throw new Error(`Invalid payment intent response`);

  return setupIntent.client_secret;
};

const refundPayment = async (payment: IPayment) => {
  let stripe = getStripe();
  let refund = await stripe.refunds.create({
    payment_intent: payment.processingId,
    amount: payment.price * 100,
    refund_application_fee: false,
  });
  return refund.id;
};

const constructWebhookEvent = (body: any, signing: string) => {
  const webHookKey = process.env.STRIPE_WEBHOOK_KEY as string;
  const stripe = getStripe();

  const event = stripe.webhooks.constructEvent(body, signing, webHookKey);

  return event;
};

const deletePaymentMethod = async (paymentMethodId: string) => {
  const stripe = getStripe();

  await stripe.paymentMethods.detach(paymentMethodId);
};

const updatePaymentIntent = async (
  paymentIntentId: string,
  { cardHolderName, metaData, shipping }: UpdatePaymentIntentParams
) => {
  const stripe = getStripe();

  if (cardHolderName && metaData && shipping) {
    await stripe.paymentIntents.update(paymentIntentId, {
      shipping: {
        name: cardHolderName,
        address: {
          line1: shipping.street,
          city: shipping.city,
          country: shipping.country,
          postal_code: shipping.postal,
          state: shipping.state,
        },
      },

      metadata: metaData,
    });

    return;
  }

  if (cardHolderName && shipping) {
    await stripe.paymentIntents.update(paymentIntentId, {
      shipping: {
        name: cardHolderName,
        address: {
          line1: shipping.street,
          city: shipping.city,
          country: shipping.country,
          postal_code: shipping.postal,
          state: shipping.state,
        },
      },
    });

    return;
  }

  if (metaData) {
    await stripe.paymentIntents.update(paymentIntentId, {
      metadata: metaData,
    });

    return;
  }
};

const createEphemeralKey = async (customerId: string) => {
  const stripe = getStripe();

  const ephemeralKey = await stripe.ephemeralKeys.create(
    { customer: customerId },
    { apiVersion: "2024-06-20" }
  );

  if (!ephemeralKey.secret)
    throw new Error(`Stripe payment key could not be created`);

  return ephemeralKey.secret;
};

const confirmPaymentMethod = async (
  paymentIntentId: string,
  paymentMethodId: string
) => {
  const stripe = getStripe();

  await stripe.paymentIntents.confirm(paymentIntentId, {
    payment_method: paymentMethodId,
  });
};

const createBankAccount = async ({
  routingNumber,
  accountNumber,
  connectId,
  user,
}: {
  routingNumber: string;
  accountNumber: string;
  connectId: string;
  user: IUser;
}) => {
  const stripe = getStripe();

  const token = await stripe.tokens.create({
    bank_account: {
      account_number: accountNumber,
      routing_number: routingNumber,
      country: "US",
      currency: "USD",
      account_holder_name: `${user.firstName} ${user.lastName}`,
    },
  });

  const externalAccount = (await stripe.accounts.createExternalAccount(
    connectId,
    { external_account: token.id, default_for_currency: true }
  )) as Stripe.BankAccount;

  if (user.bankAccount.bankAccountId.length > 0) {
    await stripe.accounts.deleteExternalAccount(
      connectId,
      user.bankAccount.bankAccountId
    );
  }

  const bankAccount = new BankAccount({
    bankAccountId: externalAccount.id,
    name: externalAccount.bank_name as string,
    routingNumber: externalAccount.routing_number as string,
    last4: externalAccount.last4,
    country: externalAccount.country,
    currency: externalAccount.currency,
    isValid: true,
  });

  return bankAccount;
};

const createPayout = async ({
  connectId,
  payoutAmount,
}: {
  connectId: string;
  payoutAmount: number;
}) => {
  const stripe = getStripe();

  const payout = await stripe.payouts.create(
    {
      amount: Math.floor(payoutAmount * 100),
      currency: "usd",
      description: `Pokopala Payout`,
      statement_descriptor: `Pokopala Payout`,
      source_type: "card",
    },
    { stripeAccount: connectId }
  );

  return payout.id;
};

const paymentMethodToCardDetails = (
  name: string,
  paymentMethod: Stripe.Response<Stripe.PaymentMethod>,
  defaultCard: boolean = false
) => {
  const cardDetails = new CardDetails({
    paymentMethodId: paymentMethod.id,
    cardName: name,
    cardHolderName: "Test Card",
    default: defaultCard,
    brand: paymentMethod.card!.brand,
    expirationMonth: paymentMethod.card!.exp_month,
    expirationYear: paymentMethod.card!.exp_year,
    last4: paymentMethod.card!.last4,
  });

  return cardDetails;
};

const createTestCard = async (
  name: string,
  token: string,
  customerId: string,
  defaultCard: boolean = false
) => {
  const stripe = getStripe();

  const paymentMethod = await stripe.paymentMethods.attach(token, {
    customer: customerId,
  });

  return paymentMethodToCardDetails(name, paymentMethod, defaultCard);
};

const createTestCards = async (customerId: string) => {
  const cards: ICardDetails[] = [];

  cards.push(
    await createTestCard(
      "Bypass Pending",
      "pm_card_bypassPending",
      customerId,
      true
    )
  );
  cards.push(
    await createTestCard(
      "Will Decline",
      "pm_card_chargeCustomerFail",
      customerId,
      false
    )
  );

  return cards;
};

const getBalance = async (connectId: string) => {
  const stripe = getStripe();

  const balance = await stripe.balance.retrieve(
    {},
    { stripeAccount: connectId }
  );

  const available = parseFloat((balance.available[0].amount / 100).toFixed(2));
  let instantAvailable: number = 0;
  let pending = parseFloat((balance.pending[0].amount / 100).toFixed(2));

  if (balance.instant_available && balance.instant_available.length > 0) {
    instantAvailable = parseFloat(
      (balance.instant_available[0].amount / 100).toFixed(2)
    );
  }

  return {
    available,
    instantAvailable,
    pending,
  };
};

const StripeService = {
  createCustomer,

  createConnectUser,
  createConnectRepresentative,
  updateConnectUser,
  createBankAccount,

  createEphemeralKey,

  createPaymentIntent,
  updatePaymentIntent,
  confirmPaymentMethod,
  refundPayment,

  getBalance,
  createPayout,

  createSetupIntent,
  deletePaymentMethod,

  createTestCards,

  constructWebhookEvent,
};

export default StripeService;
