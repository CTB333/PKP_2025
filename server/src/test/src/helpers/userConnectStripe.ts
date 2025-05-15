import { faker } from "@faker-js/faker";
import CONSTANTS from "../../../constants";
import { PayoutInfoBuisnessType } from "../../../interfaces/payout";
import { IUser } from "../../../interfaces/user";
import StripeService from "../../../services/stripeService";
import Log from "../../../utils/Log";

export const userConnectStripe = async (user: IUser) => {
  const companyName = faker.company.name();
  const taxId = CONSTANTS.test.stripe.ssn.pass;

  const customerId = await StripeService.createCustomer(user);
  const connectId = await StripeService.createConnectUser(user, {
    buisnessType: PayoutInfoBuisnessType.Individual,
    taxId,
    ip: faker.internet.ip(),
    companyName,
  });
  const cards = await StripeService.createTestCards(customerId);
  const bankAccount = await StripeService.createBankAccount({
    routingNumber: CONSTANTS.test.stripe.bank.pass.routing,
    accountNumber: CONSTANTS.test.stripe.bank.pass.account,
    connectId,
    user: user,
  });

  user.paymentInfo = {
    customerId,
    paymentMethods: cards,
    refundIds: [],
  };

  user.bankAccount = {
    bankAccountId: bankAccount.bankAccountId,
    name: bankAccount.name,
    currency: bankAccount.currency,
    last4: bankAccount.last4,
    routingNumber: bankAccount.routingNumber,
    country: bankAccount.country,
    isValid: true,
  };

  user.payoutInfo = {
    buisnessType: PayoutInfoBuisnessType.Individual,
    structure: "",
    connectId,
    taxId,
    companyName,
    companyUrl: "",
    payouts: [],
    hasUrl: false,
    isValid: true,
  };
};
