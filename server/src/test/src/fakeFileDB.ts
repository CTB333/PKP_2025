import { faker } from "@faker-js/faker";
import DotEnv from "dotenv";
import UserDB from "../../db/userDb";
import { IEvent } from "../../interfaces/event";
import { IPayment, IPaymentInfo, PaymentType } from "../../interfaces/payment";
import {
  IBankAccount,
  IPayout,
  IPayoutInfo,
  PayoutInfoBuisnessType,
} from "../../interfaces/payout";
import { IService } from "../../interfaces/service";
import { IUser } from "../../interfaces/user";
import { User, UserModel } from "../../models/userModel";
import Hash from "../../utils/Hash";
import Log from "../../utils/Log";
import TryCatch from "../../utils/TryCatch";
import {
  RULES,
  Validator,
  validatorThrowErrors,
} from "../../validation/basicValidation";
import {
  addSubDate,
  connectDB,
  createPaths,
  dropDB,
  getArgs,
  getJsonFile,
  ROOT_DIR,
  userConnectStripe,
} from "./helpers";
import {
  FakeFileEventVendorPayment,
  IFakeFileEvent,
  IFakeFileService,
  IFakeFileUser,
  JSONFileType,
} from "./types/fakeFileTypes";
import { getRandomCategories } from "./helpers/randomize";
import { Service, ServiceModel } from "../../models/serviceModel";
import { getAllAddresses } from "./helpers/addresses";
import { IAddress } from "../../interfaces/address";
import { IEventDate } from "../../interfaces/dates";
import moment from "moment";
import { Event, EventModel } from "../../models/eventModel";
import {
  EnlistableStatus,
  EnlistableType,
  IEnlistableService,
} from "../../interfaces/enlistable";
import PaymentDB from "../../db/paymentDb";
import StripeService from "../../services/stripeService";
import Rand from "../../utils/RandBetween";
import { AmPm, dateWithTime } from "./helpers/dateWithTime";
import { logDate } from "./helpers/logDate";

const DOCUMENTS: {
  users: IUser[];
  events: IEvent[];
  services: IService[];
  payments: IPayment[];
} = {
  users: [],
  events: [],
  services: [],
  payments: [],
};

const DATA: { file: JSONFileType } = {
  file: {
    users: [],
    events: [],
    services: [],
    payments: [],
    payouts: [],
  },
};

const PASSWORD = "Test";

const expectedArgs = () => {
  const args = getArgs();
  if (!args.fileName)
    throw new Error(
      `Incorrect arguments supplied:\nExpected: '--fileName <String>'\nRecieved: ${Log.json(
        args
      )}`
    );
  if (!(args.fileName as string).includes(".json"))
    throw new Error(
      `Incorrect arguments supplied:\nExpected: json file\nRecieved: ${Log.json(
        args
      )}`
    );
  return { fileName: args.fileName as string };
};

const expectedJsonFile = (data: any) => {
  const rules = {
    users: RULES.array,
    events: RULES.array,
    services: RULES.array,
    payments: RULES.array,
    payouts: RULES.array,
  };
  validatorThrowErrors(data, new Validator(data, rules));
  return data as JSONFileType;
};

const createUser = async (userModel: IFakeFileUser, password: string) => {
  let bankAccount: IBankAccount = {
    bankAccountId: "",
    name: "",
    currency: "",
    last4: "",
    routingNumber: "",
    country: "",
    isValid: false,
  };

  let paymentInfo: IPaymentInfo = {
    customerId: "",
    paymentMethods: [],
    refundIds: [],
  };

  let payoutInfo: IPayoutInfo = {
    buisnessType: PayoutInfoBuisnessType.Individual,
    structure: "",
    connectId: "",
    taxId: "",
    companyName: "",
    companyUrl: "",
    payouts: [],
    hasUrl: false,
    isValid: false,
  };

  let userInterface: IUser = {
    userId: userModel.userId,
    userName: userModel.userId,
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    email: `${userModel.userId}@gmail.com`,
    phone: faker.phone.number({ style: "national" }),
    dob: faker.date.birthdate().getTime(),
    password,
    events: userModel.events,
    services: userModel.services,
    paymentInfo,
    bankAccount,
    payoutInfo,
    notifications: [],
  };

  const user = new User(userInterface);

  await userConnectStripe(user);
  await UserDB.createUser(user);

  return user;
};

const createUsers = async (users: IFakeFileUser[]) => {
  const password = await Hash.encrypt(PASSWORD);
  const createdUsers: IUser[] = [];

  // Create listed users
  for await (let userData of users) {
    let createdUser = await createUser(userData, password);
    createdUsers.push(createdUser);
  }

  return createdUsers;
};

const createService = async (serviceModel: IFakeFileService) => {
  const serviceInterface: IService = {
    serviceId: serviceModel.serviceId,
    title: faker.book.title(),
    desc: faker.lorem.sentences({ min: 2, max: 4 }),
    categories: getRandomCategories(1, 4),
    uri: faker.image.urlPicsumPhotos({ blur: 2, width: 200, height: 200 }),
    organizerId: serviceModel.organizerId,
    events: serviceModel.events,
  };

  const service = new Service(serviceInterface);

  await ServiceModel.create(service);

  return service;
};

const createServices = async (services: IFakeFileService[]) => {
  const createdServices: IService[] = [];

  for (let serviceData of services) {
    const service = await createService(serviceData);
    createdServices.push(service);
  }

  return createdServices;
};

const createEventDateTime = (startingTime: boolean) => {
  let startingDate = moment();

  if (!startingTime) {
    startingDate = startingDate.add(1, "days");
  }

  const date = dateWithTime(
    startingDate.toDate(),
    startingTime ? 9 : 1,
    startingTime ? AmPm.Pm : AmPm.Am
  );

  return date;
};

const createEventVendors = async (
  eventModel: IFakeFileEvent,
  event: IEvent
): Promise<[IEnlistableService[], IPayment[]]> => {
  const vendors: IEnlistableService[] = [];
  const payments: IPayment[] = [];
  const eventOrganizer = DOCUMENTS.users.find(
    (user) => user.userId === event.organizerId
  )!;

  const applicationsCloseOn = addSubDate(
    new Date(event.vendorAppOpenUntil),
    -1,
    "days"
  );

  // TODO handle case where the same organizer of multiple services applies with multiple services
  // TODO same setup as above ^ handle case where multipe services applied with different application statuses
  for await (let vendorModel of eventModel.vendors) {
    const service = DOCUMENTS.services.find(
      (service) => service.serviceId === vendorModel.serviceId
    )!;
    const serviceOrganizer = DOCUMENTS.users.find(
      (user) => user.userId === service.organizerId
    )!;
    const paymentMethod = serviceOrganizer.paymentInfo.paymentMethods[0];

    let depositId = undefined;
    let paymentId = undefined;

    if (vendorModel.payment !== FakeFileEventVendorPayment.None) {
      // Any day between 3 - 8 days before applications close
      const depositCreatedOn = addSubDate(
        applicationsCloseOn,
        Rand.between(3, 8) * -1,
        "days"
      );

      // Any day between deposit date and 1 day before applications close
      const paymentCreatedOn = faker.date.between({
        from: depositCreatedOn,
        to: applicationsCloseOn,
      });

      if (event.vendorsMustPayDeposit) {
        const payment = await PaymentDB.createPayment({
          buyerId: service.organizerId,
          connectId: eventOrganizer.payoutInfo.connectId,
          customerId: serviceOrganizer.paymentInfo.customerId,
          price: event.vendorDepositCharge,
          sellerId: event.organizerId,
          eventId: event.eventId,
          paymentMethodId: paymentMethod.paymentMethodId,
          paymentType: PaymentType.VendorDeposit,
          createdOn: depositCreatedOn.getTime(),
        });
        await StripeService.confirmPaymentMethod(
          payment.paymentIntentId,
          paymentMethod.paymentMethodId
        );

        depositId = payment.paymentId;
        payments.push(payment.payment);

        Log.log(
          `\t\t${vendorModel.serviceId} - Deposit of $${
            event.vendorDepositCharge
          } made on ${logDate(depositCreatedOn)}`
        );
      }

      if (
        event.vendorsMustPay &&
        vendorModel.payment === FakeFileEventVendorPayment.Full
      ) {
        const payment = await PaymentDB.createPayment({
          buyerId: service.organizerId,
          connectId: eventOrganizer.payoutInfo.connectId,
          customerId: serviceOrganizer.paymentInfo.customerId,
          price: event.vendorCharge,
          sellerId: event.organizerId,
          eventId: event.eventId,
          paymentMethodId: paymentMethod.paymentMethodId,
          paymentType: PaymentType.VendorFee,
          serviceId: service.serviceId,
          createdOn: paymentCreatedOn.getTime(),
        });
        await StripeService.confirmPaymentMethod(
          payment.paymentIntentId,
          paymentMethod.paymentMethodId
        );

        paymentId = payment.paymentId;
        payments.push(payment.payment);

        Log.log(
          `\t\t${vendorModel.serviceId} - Payment of $${
            event.vendorCharge
          } made on ${logDate(paymentCreatedOn)}`
        );
      }
    }

    const vendor: IEnlistableService = {
      applicantId: service.organizerId,
      dates: vendorModel.dates,
      serviceId: service.serviceId,
      status: vendorModel.status,
      type: EnlistableType.ServiceApplication,
      depositId,
      paymentId,
    };

    vendors.push(vendor);
    Log.log(``);
  }

  return [vendors, payments];
};

const createEvent = async (
  eventModel: IFakeFileEvent,
  addresses: IAddress[]
): Promise<[IEvent, IPayment[]]> => {
  const dates: IEventDate[] = eventModel.dates.map((date) => ({
    dateId: date.dateId,
    start: addSubDate(
      createEventDateTime(true),
      date.adjustBy,
      "days"
    ).getTime(),
    end: addSubDate(
      createEventDateTime(false),
      date.adjustBy,
      "days"
    ).getTime(),
  }));

  Log.log(``);
  Log.space(`\tEvent ${eventModel.eventId}`);

  dates.forEach((date) =>
    Log.log(
      `\t\tEvent date ${logDate(new Date(date.start))} - ${logDate(
        new Date(date.end)
      )}`
    )
  );

  Log.log(``);

  let vendorAppOpenUntil = dateWithTime(
    addSubDate(
      new Date(
        dates.find(
          (date) => date.dateId === eventModel.vendorAppOpenUntil.dateId
        )!.start
      ),
      eventModel.vendorAppOpenUntil.adjustBy,
      "days"
    ),
    8,
    AmPm.Am
  );

  Log.space(`\t\tEvent closes applications on ${logDate(vendorAppOpenUntil)}`);

  const eventInterface: IEvent = {
    title: faker.music.songName(),
    desc: faker.lorem.sentences({ min: 2, max: 5 }),
    image: faker.image.urlPicsumPhotos({ blur: 2, width: 200, height: 200 }),
    vendorDesc: faker.lorem.sentences({ min: 2, max: 5 }),
    vendorCategories: getRandomCategories(2, 5),
    eventId: eventModel.eventId,
    organizerId: eventModel.organizerId,
    address: addresses[eventModel.address],
    dates,
    vendors: [],
    vendorAppOpenUntil: vendorAppOpenUntil.getTime(),
    vendorCharge: eventModel.vendorCharge,
    vendorDepositCharge: eventModel.vendorDepositCharge,
    vendorsMustPay: eventModel.vendorCharge !== 0,
    vendorsMustPayDeposit: eventModel.vendorDepositCharge !== 0,
    lastUpdated: new Date().getTime(),
  };

  const [vendors, payments] = await createEventVendors(
    eventModel,
    eventInterface
  );
  eventInterface.vendors = vendors;

  const event = new Event(eventInterface);

  await EventModel.create(event);

  return [event, payments];
};

const createEvents = async (
  events: IFakeFileEvent[]
): Promise<[IEvent[], IPayment[]]> => {
  const createdEvents: IEvent[] = [];
  const addresses = await getAllAddresses();
  let createdPayments: IPayment[] = [];

  for (let eventData of events) {
    const [event, payments] = await createEvent(eventData, addresses);
    createdEvents.push(event);
    createdPayments = createdPayments.concat(payments);
  }

  return [createdEvents, createdPayments];
};

const createData = async () => {
  Log.blue(`Creating users ${DATA.file.users.length} ...`, false);
  const createdUsers = await createUsers(DATA.file.users);
  Log.blue(`Created ${createdUsers.length} users`);

  DOCUMENTS.users = createdUsers;

  Log.blue(`Creating services ${DATA.file.services.length} ...`, false);
  const createdServices = await createServices(DATA.file.services);
  Log.blue(`Created ${createdServices.length} services`);

  DOCUMENTS.services = createdServices;

  Log.blue(`Creating events ${DATA.file.events.length} ...`, false);
  const [createdEvents, createdPayments] = await createEvents(DATA.file.events);
  Log.blue(
    `Created ${createdEvents.length} events with ${createdPayments.length} payments`
  );

  DOCUMENTS.events = createdEvents;
  DOCUMENTS.payments = createdPayments;

  // TODO add support for payouts
};

const runner = () =>
  TryCatch(
    async () => {
      DotEnv.config();
      await connectDB();
      await dropDB();

      const args = expectedArgs();
      const jsonData = expectedJsonFile(
        getJsonFile(createPaths(ROOT_DIR, "src/test/data", args.fileName))
      );

      DATA.file = jsonData;

      await createData();
    },
    (err) => {
      Log.yellow(`Error running fake file`, false);
      Log.space(err);
    }
  );

runner().then(() => {
  Log.green(`Runner Completed`);
});
