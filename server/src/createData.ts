import { IPayout, PayoutInfoBuisnessType } from "./interfaces/payout";
import { IUser } from "./interfaces/user";
import StripeService from "./services/stripeService";
import Hash from "./utils/Hash";
import UniqueId from "./utils/UniqueId";
import { faker } from "@faker-js/faker";
import CONSTANTS from "./constants";
import UserDB from "./db/userDb";
import Log from "./utils/Log";
import DotEnv from "dotenv";
import mongoose, { mongo } from "mongoose";
import AdminDB from "./db/adminDb";
import { AdminType } from "./interfaces/admin";
import Rand from "./utils/RandBetween";
import { IEvent } from "./interfaces/event";
import GeoLocation from "./utils/GeoLocation";
import { IAddress, ICreateAddress } from "./interfaces/address";
import moment from "moment";
import { AllServiceTypes, ServiceTypes } from "./interfaces/serviceTypes";
import EventDB from "./db/eventDb";
import { IService } from "./interfaces/service";
import ServiceDB from "./db/serviceDb";
import {
  EnlistableStatus,
  EnlistableStatusValues,
  EnlistableType,
} from "./interfaces/enlistable";
import PaymentDB from "./db/paymentDb";
import { IPayment, PaymentType } from "./interfaces/payment";
import { IEventDate } from "./interfaces/dates";

const VALID_ADDRESSES: ICreateAddress[] = [
  {
    street: "65 Marine Dr",
    city: "Buffalo",
    postal: "14228",
    state: "NY",
    country: "US",
  },
  {
    street: "666 South Ave",
    city: "Rochester",
    postal: "14620",
    state: "NY",
    country: "USA",
  },
  {
    street: "791 Meigs St",
    city: "Rochester",
    postal: "14620",
    state: "NY",
    country: "USA",
  },
  // {
  //   street: "155 Pattonwood Dr",
  //   city: "Rochester",
  //   postal: "14617",
  //   state: "NY",
  //   country: "USA",
  // },
  // {
  //   street: "18 Bennington Dr",
  //   city: "Rochester",
  //   postal: "14616",
  //   state: "NY",
  //   country: "USA",
  // },
  // {
  //   street: "",
  //   city: "",
  //   postal: "",
  //   state: "",
  //   country: "",
  // },
];
const PASSWORD = "Test";

const getRandomIndexInArray = <T>(arr: T[]) =>
  arr[Rand.between(0, arr.length - 1)];

const getRandomIndexInArrayNotLast = <T>(arr: T[], last: number[]) =>
  arr[Rand.betweenNotLast([0, arr.length - 1], last)];

const createUniqueStringArray = (len: number, cb: () => string) => [
  ...new Set(Array(len).fill(1).map(cb)),
];

const getAddressCoords = async (addy: ICreateAddress) =>
  await GeoLocation.getLatLng(addy, new AbortController());

const createUsers = async (num: number) => {
  const users: IUser[] = [];
  const password = await Hash.encrypt(PASSWORD);

  for (let i = 0; i < num; i++) {
    Log.log(`Creating User ${i + 1}/${num}...`);

    const user: IUser = {
      userId: UniqueId(),
      userName: faker.internet.username(),
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      email: faker.internet.email(),
      phone: faker.phone.number({ style: "international" }),
      dob: faker.date.birthdate().getTime(),
      password: password,
      events: [],
      services: [],
      paymentInfo: {
        customerId: "",
        paymentMethods: [],
        refundIds: [],
      },
      bankAccount: {
        bankAccountId: "",
        name: "",
        currency: "",
        last4: "",
        routingNumber: "",
        country: "",
        isValid: false,
      },
      payoutInfo: {
        buisnessType: PayoutInfoBuisnessType.Individual,
        structure: "",
        connectId: "",
        taxId: "",
        companyName: "",
        companyUrl: "",
        payouts: [],
        hasUrl: false,
        isValid: false,
      },
      notifications: [],
    };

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

    let createdUser = await UserDB.createUser(user);

    users.push(createdUser.toUser());
  }

  Log.log(``);

  return users;
};

const createAdmin = async () => {
  const password = await Hash.encrypt("MacLeod3!!03");
  AdminDB.createAdmin({
    adminId: `67b266b0d0834917a030e4ff`,
    adminType: AdminType.Super,
    password,
    userName: "ctondreau",
  });
};

const createEvents = async (
  num: number,
  allUsers: IUser[],
  excludeUsers: string[] = [],
  activeEventCount?: number
) => {
  let activeEvents = 0;

  const createEventDates = () => {
    let eventIsOver =
      activeEventCount !== undefined && activeEvents < activeEventCount
        ? false
        : Rand.flip(); // true;

    if (!eventIsOver) {
      activeEvents += 1;
    }

    let start = moment(new Date()).hour(20);

    if (eventIsOver) {
      start = start.subtract(Rand.between(1, 3), "weeks");
    } else {
      start = start.add(Rand.between(1, 3), "weeks");
    }

    const end = start.add(6, "hours");

    let date: IEventDate = {
      dateId: UniqueId(),
      start: start.toDate().getTime(),
      end: end.toDate().getTime(),
    };

    return [date];
  };

  const events: IEvent[] = [];
  const users = allUsers.filter((user) => !excludeUsers.includes(user.userId));

  // const address: IAddress = {
  //   street: faker.location.streetAddress(),
  //   city: faker.location.city(),
  //   postal: faker.location.zipCode(),
  //   state: faker.location.state(),
  //   country: faker.location.countryCode(),
  //   lat: faker.location.latitude(),
  //   lng: faker.location.longitude(),
  // };

  const lastUserIndex = [-1];

  for (let i = 0; i < num; i++) {
    const user = getRandomIndexInArrayNotLast(users, lastUserIndex);
    const address = (
      await getAddressCoords(getRandomIndexInArray(VALID_ADDRESSES))
    )[0];
    Log.log(`Creating Event ${i + 1}/${num}...`);
    Log.log(`Event`);
    Log.log(Log.indent(Log.json(address)));
    // Log.log(`\tLast user index: ${lastUserIndex}`);

    let vendorCharge = 0;
    let vendorDepositCharge = 0;
    let vendorsMustPay = true || Rand.between(0, 1) ? true : false;
    let vendorsMustPayDeposit = true || Rand.between(0, 1) ? true : false;

    if (vendorsMustPay) vendorCharge = Rand.between(50, 150);

    if (vendorsMustPayDeposit) vendorDepositCharge = Rand.between(10, 45);

    const eventDates = createEventDates();

    const event: IEvent = {
      eventId: UniqueId(),
      title: faker.music.songName(),
      desc: faker.lorem.paragraphs(2),
      dates: eventDates,
      organizerId: user.userId,
      image: faker.image.urlPicsumPhotos({ blur: 0, width: 300, height: 400 }),
      address,
      vendors: [],
      vendorDesc: faker.lorem.paragraphs(2),
      vendorCategories: createUniqueStringArray(
        Rand.between(0, AllServiceTypes.length - 1),
        () => getRandomIndexInArray(AllServiceTypes)
      ),
      vendorAppOpenUntil: moment(new Date(eventDates[0].start))
        .subtract(1, "hour")
        .toDate()
        .getTime(),
      vendorCharge,
      vendorDepositCharge,
      vendorsMustPay,
      vendorsMustPayDeposit,
      lastUpdated: new Date().getTime(),
    };

    // Logging
    event.dates.forEach((date) =>
      Log.log(
        `\t${new Date(date.start).toLocaleString()} - ${new Date(
          date.end
        ).toLocaleString()}`
      )
    );

    const createdEvent = await EventDB.createEvent(event);
    await UserDB.organizeEvent(createdEvent.eventId, user.userId);
    user.events.push(createdEvent.eventId);

    events.push(createdEvent);
  }

  Log.log(``);

  return events;
};

const createServices = async (
  num: number,
  allUsers: IUser[],
  excludeUsers: string[] = []
) => {
  const services: IService[] = [];
  let users = allUsers.filter((user) => !excludeUsers.includes(user.userId));

  if (users.length === 0) {
    users = allUsers;
  }

  const lastUserIndex = [-1];

  for (let i = 0; i < num; i++) {
    const user = getRandomIndexInArrayNotLast(users, lastUserIndex);

    Log.log(`Creating Service ${i + 1}/${num}...`);
    // Log.log(`\tLast user index: ${lastUserIndex}`);

    Log.log(`User`);
    Log.log(user);
    Log.log(Log.indent(Log.json(user)));

    let service: IService = {
      serviceId: UniqueId(),
      title: faker.music.songName(),
      desc: faker.lorem.paragraphs(2),
      categories: createUniqueStringArray(
        Rand.between(0, AllServiceTypes.length - 1),
        () => getRandomIndexInArray(AllServiceTypes)
      ),
      uri: faker.image.urlPicsumPhotos({ blur: 0, width: 300, height: 400 }),
      organizerId: user.userId,
      events: [],
    };

    const createdService = await ServiceDB.createService(service);
    await UserDB.addService(user.userId, createdService.serviceId);
    user.services.push(createdService.serviceId);

    services.push(createdService);
  }

  Log.log(``);

  return services;
};

const connectServicesAndEvents = async (
  events: IEvent[],
  services: IService[],
  users: IUser[]
) => {
  const payments = [];

  for (let j = 0; j < events.length; j++) {
    Log.log(``);
    Log.log(`Creating event connections ${j + 1}/${events.length}...`);

    const event = events[j];
    const numOfServices = Rand.between(1, services.length);
    const seller = users.find((user) => event.organizerId === user.userId)!;

    const lastServiceIndex = [-1];

    if (!event.vendorsMustPay && !event.vendorsMustPayDeposit) {
      Log.yellow(`\tEvent does not accept payments`, false);
      continue;
    }

    for (let i = 0; i < numOfServices; i++) {
      Log.log(`\tCreating service connection ${i + 1}/${numOfServices}...`);

      // Find unadded service
      const appliedServices = event.vendors.map((vendor) => vendor.serviceId);
      let unaddedServices = services.filter(
        (service) =>
          !appliedServices.includes(service.serviceId) &&
          service.organizerId !== event.organizerId
      );

      if (unaddedServices.length === 0) {
        Log.yellow(`\t\tFound no unadded services for event ${j + 1}`, false);
        continue;
      }

      let service = getRandomIndexInArrayNotLast(
        unaddedServices,
        lastServiceIndex
      );

      const buyer = users.find((user) => service.organizerId === user.userId)!;

      const status = Rand.flip()
        ? EnlistableStatus.Accepted
        : getRandomIndexInArray(EnlistableStatusValues);
      const dates = createUniqueStringArray(
        Rand.between(1, event.dates.length),
        () => getRandomIndexInArray(event.dates.map((date) => date.dateId))
      );

      let depositId: string | undefined = undefined;
      let paymentId: string | undefined = undefined;
      const paymentMethodId =
        buyer.paymentInfo.paymentMethods[0].paymentMethodId;

      let createdOn = moment(new Date(event.vendorAppOpenUntil)).subtract(
        1,
        "day"
      );
      if (Rand.flip())
        createdOn = createdOn.subtract(Rand.between(1, 7), "days");

      if (event.vendorsMustPayDeposit) {
        Log.green(
          `\t\t\t${service.title} paid to get into ${event.title} (PARTIAL)`,
          false
        );
        const payment = await PaymentDB.createPayment({
          buyerId: service.organizerId,
          connectId: seller.payoutInfo.connectId,
          customerId: buyer.paymentInfo.customerId,
          price: event.vendorDepositCharge,
          sellerId: event.organizerId,
          eventId: event.eventId,
          paymentMethodId,
          paymentType: PaymentType.VendorDeposit,
          createdOn: createdOn
            .subtract(Rand.between(1, 3), "days")
            .toDate()
            .getTime(),
        });
        await StripeService.confirmPaymentMethod(
          payment.paymentIntentId,
          paymentMethodId
        );
        depositId = payment.paymentId;
        payments.push(payment.payment);
      }

      if (event.vendorsMustPay && status === EnlistableStatus.Accepted) {
        Log.green(
          `\t\t\t${service.title} fully paid for ${event.title} (FULL)`,
          false
        );

        const payment = await PaymentDB.createPayment({
          buyerId: service.organizerId,
          connectId: seller.payoutInfo.connectId,
          customerId: buyer.paymentInfo.customerId,
          price: event.vendorCharge,
          sellerId: event.organizerId,
          eventId: event.eventId,
          paymentMethodId,
          paymentType: PaymentType.VendorFee,
          serviceId: service.serviceId,
          createdOn: createdOn.toDate().getTime(),
        });
        await StripeService.confirmPaymentMethod(
          payment.paymentIntentId,
          paymentMethodId
        );
        paymentId = payment.paymentId;
        payments.push(payment.payment);
      }

      // Add service to event
      await EventDB.addVendor({
        eventId: event.eventId,
        serviceDate: { serviceId: service.serviceId, dates },
        applicantId: service.organizerId,
        depositId,
        paymentId,
      });
      await EventDB.updateVendorServiceStatus(
        event.eventId,
        service.serviceId,
        status
      );
      event.vendors.push({
        applicantId: service.organizerId,
        serviceId: service.serviceId,
        dates,
        status,
        type: EnlistableType.ServiceApplication,
        depositId,
        paymentId,
      });
    }
  }

  Log.log(``);
  return payments;
};

const connectPayout = async (
  payments: IPayment[],
  users: IUser[],
  events: IEvent[]
) => {
  let payouts: IPayout[] = [];

  const isEventOver = (event: IEvent) => {
    const today = new Date();

    let lastDate = event.dates[event.dates.length - 1];

    if (lastDate.end < today.getTime()) return true;

    return false;
  };

  for (let i = 0; i < events.length; i++) {
    const event = events[i];
    const organizer = users.find((user) => user.userId === event.organizerId)!;

    if (!isEventOver(event)) continue; // Event is ongoing so skip

    Log.log(`Creating Payouts for ${event.title}`);

    const allEventPayments = payments.filter(
      (payment) => payment.eventId === event.eventId
    );
    const paymentIds = allEventPayments.map((payment) => payment.paymentId);

    let totalPayout = allEventPayments.reduce(
      (total, payment) => total + payment.price,
      0
    );
    let stripeTotalPayout = await StripeService.getBalance(
      organizer.payoutInfo.connectId
    );

    if (totalPayout > stripeTotalPayout.instantAvailable) {
      Log.yellow(
        `\tCalculated total greater than available total: ${totalPayout}>${stripeTotalPayout.instantAvailable}`,
        false
      );
      continue;
    }

    Log.log(`\tTotal - ${totalPayout}`);
    Log.log(`\tStripe Total - ${stripeTotalPayout.instantAvailable}`);

    const payoutId = await StripeService.createPayout({
      connectId: organizer.payoutInfo.connectId,
      payoutAmount: totalPayout,
    });

    for (let paymentId of paymentIds) {
      await PaymentDB.paymentCollected(paymentId, payoutId);
    }

    const payout: IPayout = {
      amount: totalPayout,
      payoutId,
      bankAccount: organizer.bankAccount,
      createdOn: new Date().getTime(),
      userId: organizer.userId,
      paymentIds,
    };

    await UserDB.addPayout(organizer.userId, payout);
    organizer.payoutInfo.payouts.push(payout);

    payouts.push(payout);
  }

  Log.log(``);

  return payouts;
};

export const createFakeData = async () => {
  try {
    Log.blue(`Creating fake data`);

    await mongoose.connection.db.dropDatabase();
    await createAdmin();

    const users = await createUsers(6);

    Log.green(`Created ${users.length} users`, true);
    // Log.space(Log.json(users));

    const events = await createEvents(8, users, [], 6);

    Log.green(`Created ${events.length} events`, true);
    // Log.space(Log.json(events));

    const services = await createServices(
      4,
      users,
      events.map((event) => event.organizerId)
    );

    Log.green(`Created ${services.length} services`, true);
    // Log.space(Log.json(services));

    const payments = await connectServicesAndEvents(events, services, users);
    Log.green(`Services paid to enter events`);

    const payouts = await connectPayout(payments, users, events);
    Log.green(`Payouts initiated for users`);

    return {
      users,
      events,
      services,
      payments,
      payouts,
    };
  } catch (err: any) {
    Log.red(`Create Data Error:`, false);
    Log.yellow(err.message);
  }
};

DotEnv.config();

const db = `mongodb+srv://Colin:Colin@pkpdev.hnxac.mongodb.net/${"testing"}?retryWrites=true&w=majority`;
// mongoose
//   .connect(db, {
//     // keepAlive: true,
//     connectTimeoutMS: 10000,
//     socketTimeoutMS: 45000,
//     family: 4, // Use IPv4, skip trying IPv6
//     autoIndex: true,
//   })
//   .then(async () => {
//     // await createFakeData();
//   });

export default {};
