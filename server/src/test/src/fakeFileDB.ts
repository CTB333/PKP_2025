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
  FakeFileStripeSetup,
  IFakeFileEvent,
  IFakeFileNotification,
  IFakeFilePayout,
  IFakeFileReview,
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
import { IReview, Rating, ReviewType } from "../../interfaces/reviews";
import ReviewModel, {
  Review,
  ReviewEvent,
  ReviewService,
  ReviewUser,
} from "../../models/reviewModel";
import {
  INotification,
  NotificationAction,
  NotificationType,
} from "../../interfaces/notifications";
import UniqueId from "../../utils/UniqueId";
import { Price } from "../../models/priceModel";
import Delay from "./helpers/delay";
import ListUtils from "../../utils/ListUtils";
import { Payout } from "../../models/payoutModel";
import { exit } from "process";

const DOCUMENTS: {
  users: IUser[];
  events: IEvent[];
  services: IService[];
  payments: IPayment[];
  reviews: IReview[];
} = {
  users: [],
  events: [],
  services: [],
  payments: [],
  reviews: [],
};

const DATA: { file: JSONFileType } = {
  file: {
    users: [],
    events: [],
    services: [],
    payments: [],
    payouts: [],
    reviews: [],
    notifications: [],
  },
};

const PASSWORD = "Test";

const expectedArgs = () => {
  const args = getArgs();
  const fileNameArg = args["file-name"] || args["fileName"] || args["_"][0];
  if (!fileNameArg)
    throw new Error(
      `Incorrect arguments supplied:\nExpected: '--file-name <String>'\nRecieved: ${Log.json(
        args
      )}`
    );
  if (!(fileNameArg as string).includes(".json"))
    throw new Error(
      `Incorrect arguments supplied:\nExpected: json file\nRecieved: ${Log.json(
        args
      )}`
    );
  return { fileName: fileNameArg as string };
};

const expectedJsonFile = (data: any) => {
  const rules = {
    users: RULES.array,
    events: RULES.array,
    services: RULES.array,
    payments: RULES.array,
    payouts: RULES.array,
    reviews: RULES.array,
  };
  validatorThrowErrors(new Validator(data, rules));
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

  if (userModel.stripeSetup !== FakeFileStripeSetup.None)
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
    title: `${serviceModel.serviceId} ${faker.word.sample()}`,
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

  const userPayments: {
    [key: string]: { depositId?: string; paymentId?: string };
  } = {};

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

      const userPayment:
        | {
            depositId?: string;
            paymentId?: string;
          }
        | undefined = userPayments[serviceOrganizer.userId] ?? undefined;

      if (userPayment?.depositId) {
        depositId = userPayment.depositId;
        Log.log(
          `\t\t${vendorModel.serviceId} : ${serviceOrganizer.userId} - Deposit extended to include`
        );
      }

      if (
        userPayment?.paymentId &&
        event.vendorsMustPay &&
        vendorModel.payment === FakeFileEventVendorPayment.Full
      ) {
        paymentId = userPayment.paymentId;
        Log.log(
          `\t\t${vendorModel.serviceId} : ${serviceOrganizer.userId} - Payment extended to include`
        );
      }

      if (event.vendorsMustPayDeposit && !userPayment?.depositId) {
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

        await Delay.milliseconds(500); // To give time for the stripe webhook event to access the DB w/o race conditions

        depositId = payment.paymentId;
        payments.push(payment.payment);

        userPayments[serviceOrganizer.userId] = {
          ...userPayments[serviceOrganizer.userId],
          depositId,
        };

        Log.log(
          `\t\t${vendorModel.serviceId} : ${
            serviceOrganizer.userId
          } - Deposit of $${event.vendorDepositCharge} made on ${logDate(
            depositCreatedOn
          )}`
        );
      }

      if (
        event.vendorsMustPay &&
        vendorModel.payment === FakeFileEventVendorPayment.Full &&
        !userPayment?.paymentId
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

        await Delay.milliseconds(500); // To give time for the stripe webhook event to access the DB w/o race conditions

        paymentId = payment.paymentId;
        payments.push(payment.payment);

        userPayments[serviceOrganizer.userId] = {
          ...userPayments[serviceOrganizer.userId],
          paymentId,
        };

        Log.log(
          `\t\t${vendorModel.serviceId} : ${
            serviceOrganizer.userId
          } - Payment of $${event.vendorCharge} made on ${logDate(
            paymentCreatedOn
          )}`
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

    Delay.milliseconds(500); // To give time for the stripe webhook event to access the DB w/o race conditions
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
    title: `${eventModel.eventId} ${faker.word.sample()}`,
    desc: faker.lorem.sentences({ min: 2, max: 5 }),
    image: faker.image.urlPicsumPhotos({ blur: 2, width: 200, height: 200 }),
    vendorDesc: faker.lorem.sentences({ min: 2, max: 5 }),
    vendorCategories: getRandomCategories(2, 5),
    eventId: eventModel.eventId,
    organizerId: eventModel.organizerId,
    address: addresses[eventModel.address],
    dates,
    vendors: eventModel.vendors.map((vendor) => ({
      type: EnlistableType.ServiceApplication,
      applicantId:
        DOCUMENTS.services.find(
          (service) => service.serviceId === vendor.serviceId
        )?.organizerId ?? "",
      dates: vendor.dates,
      serviceId: vendor.serviceId,
      status: vendor.status,
      depositId: "",
      paymentId: "",
    })),
    vendorAppOpenUntil: vendorAppOpenUntil.getTime(),
    pricing: [
      Price.createFeePrice(
        eventModel.vendorCharge,
        eventModel.vendorCharge !== 0
      ),
      Price.createDepositPrice(
        eventModel.vendorDepositCharge,
        eventModel.vendorDepositCharge !== 0
      ),
    ],
    vendorCharge: eventModel.vendorCharge,
    vendorDepositCharge: eventModel.vendorDepositCharge,
    vendorsMustPay: eventModel.vendorCharge !== 0,
    vendorsMustPayDeposit: eventModel.vendorDepositCharge !== 0,
    lastUpdated: new Date().getTime(),
  };

  const event = new Event(eventInterface);
  await EventModel.create(event);

  const [vendors, payments] = await createEventVendors(
    eventModel,
    eventInterface
  );
  event.vendors = vendors;

  await EventModel.updateOne({ eventId: event.eventId }, event);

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

const createReviews = async (reviewModels: IFakeFileReview[]) => {
  const createdReviews: IReview[] = [];

  for (let reviewModel of reviewModels) {
    const reviewInterface: IReview = {
      reviewId: reviewModel.reviewId,
      authorId: reviewModel.authorId,
      subjectId: reviewModel.subjectId,
      title: `${reviewModel.reviewId} ${faker.word.sample()}`,
      desc: faker.lorem.lines(3),
      rating: (reviewModel.rating ?? Rand.between(2, 5)) as Rating,
      creationDate: addSubDate(
        new Date(),
        Rand.between(1, 14),
        "days"
      ).getTime(),
      type: reviewModel.type,
    };

    let review!: Review;

    if (reviewInterface.type === ReviewType.Service && reviewModel.serviceId) {
      review = new ReviewService({
        ...reviewInterface,
        serviceId: reviewModel.serviceId,
      });
    }

    if (reviewInterface.type === ReviewType.Event && reviewModel.eventId) {
      review = new ReviewEvent({
        ...reviewInterface,
        eventId: reviewModel.eventId,
      });
    }

    if (reviewInterface.type === ReviewType.User) {
      review = new ReviewUser(reviewInterface);
    }

    await ReviewModel.create([review]);
    createdReviews.push(review);
  }

  return createdReviews;
};

const createNotificiation = async (
  notificationModel: IFakeFileNotification
) => {
  const user = DOCUMENTS.users.find(
    (user) => user.userId === notificationModel.toUserId
  );

  if (!user) return undefined;

  const notification: INotification = {
    notificationId: UniqueId(),
    type: notificationModel.type,
    action: notificationModel.action,
    title: notificationModel.title ?? faker.lorem.sentence(),
    viewed: notificationModel.viewed ?? false,
    createdOn: faker.date.recent({ days: 5 }).getTime(),
  };

  await UserDB.addNotification(user.userId, notification);

  return notification;
};

const createNotifications = async (
  notificationModels: IFakeFileNotification[]
) => {
  const notifications: INotification[] = [];

  for await (let notifModel of notificationModels) {
    const notif = await createNotificiation(notifModel);
    notif && notifications.push(notif);
  }

  return notifications;
};

const createPayout = async (payoutModel: IFakeFilePayout) => {
  const toUserIndex = DOCUMENTS.users.findIndex(
    (user) => user.userId === payoutModel.toUser
  );

  if (toUserIndex === -1)
    throw new Error(
      `Could not find user from payout model: ${payoutModel.toUser}`
    );

  const toUser = DOCUMENTS.users[toUserIndex];

  const forEvents = DOCUMENTS.events.filter((event) =>
    payoutModel.forEventIds.includes(event.eventId)
  );

  const allEventPaymentIds = ListUtils.uniqueArray(
    forEvents
      .flatMap((event) =>
        event.vendors.flatMap((eventVendor) => [
          eventVendor.depositId,
          eventVendor.paymentId,
        ])
      )
      .filter((id) => id !== undefined)
  );
  const allEventPayments = DOCUMENTS.payments.filter((payment) =>
    allEventPaymentIds.includes(payment.paymentId)
  );

  const payoutAmount = allEventPayments.reduce(
    (prevVal, item) => prevVal + item.price,
    0
  );

  const payoutId = await StripeService.createPayout({
    connectId: toUser.payoutInfo.connectId,
    payoutAmount,
  });

  await Promise.all(
    allEventPayments.map(
      async (payment) =>
        await PaymentDB.paymentCollected(payment.paymentId, payoutId)
    )
  );

  const payout = new Payout({
    amount: payoutAmount,
    payoutId,
    bankAccount: toUser.bankAccount,
    createdOn: new Date().getTime(),
    userId: toUser.userId,
    paymentIds: allEventPaymentIds,
  });
  const newUser = await UserDB.addPayout(toUser.userId, payout);

  DOCUMENTS.users[toUserIndex] = newUser.toUser();

  return payout;
};

const createPayouts = async (payoutModels: IFakeFilePayout[]) => {
  const payouts: IPayout[] = [];

  for await (let payoutModel of payoutModels) {
    const payout = await createPayout(payoutModel);

    payouts.push(payout);
  }

  return payouts;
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

  Log.blue(`Creating reviews ${DATA.file.reviews.length} ...`, false);
  const createdReviews = await createReviews(DATA.file.reviews);
  Log.blue(`Created ${createdReviews.length} reviews`);

  DOCUMENTS.reviews = createdReviews;

  Log.blue(
    `Creating notifications ${DATA.file.notifications.length} ...`,
    false
  );
  const createdNotifications = await createNotifications(
    DATA.file.notifications
  );
  Log.blue(`Created ${createdNotifications.length} notifications`);

  Log.blue(`Creating payouts ${DATA.file.payouts.length}...`);
  const createdPayouts = await createPayouts(DATA.file.payouts);
  Log.blue(`Created ${createdPayouts.length} payouts`);
};

const runner = () =>
  TryCatch(
    async () => {
      DotEnv.config();
      await connectDB();
      await dropDB();

      const args = expectedArgs();

      Log.blue(`Running file: ${args.fileName}`);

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

runner()
  .then(() => {
    Log.green(`Runner Completed`);
    exit();
  })
  .catch((err) => {
    Log.red(`Runner completed with error:`, false);
    Log.log(err);
  });
