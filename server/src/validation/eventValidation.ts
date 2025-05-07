import EventDB from "../db/eventDb";
import { IAddress } from "../interfaces/address";
import { ICreateDate } from "../interfaces/dates";
import {
  EnlistableStatus,
  EnlistableStatusValues,
} from "../interfaces/enlistable";
import { Session } from "../interfaces/mongo";
import { IPayment } from "../interfaces/payment";
import { IServiceDatesDto } from "../interfaces/service";
import Log from "../utils/Log";
import AddressValidation from "./addressValidation";
import ArrayValidation from "./arrayValidation";
import { BoolValidation } from "./boolValidation";
import DateValidation from "./dateValidation";
import NumberValidation from "./numberValidation";
import PaymentValidation from "./paymentValidation";
import ServiceValidation from "./serviceValidation";
import StringValidation from "./stringValidation";
import UserValidation from "./userValidation";

const createEventValidation = (data: any) => {
  const editEventData = editEvent(data);

  if (!BoolValidation.isBoolean(data?.vendorsMustPay))
    throw new Error(`Missing vendor application fee status`);
  if (!BoolValidation.isBoolean(data?.vendorsMustPayDeposit))
    throw new Error(`Missing vendor application deposit fee status`);

  if (
    data.vendorsMustPay &&
    !NumberValidation.greaterThanEqual1(data?.vendorCharge)
  )
    throw new Error(`Missing vendor application fee`);
  if (
    data.vendorsMustPayDeposit &&
    !NumberValidation.greaterThanEqual1(data?.vendorDepositCharge)
  )
    throw new Error(`Missing vendor application deposit fee`);

  if (!NumberValidation.isNumber(data?.vendorAppOpenUntil))
    throw new Error(`Missing date to close vendor applications`);

  return {
    ...editEventData,
    vendorAppOpenUntil: data.vendorAppOpenUntil as number,
    vendorCharge: data.vendorCharge as number,
    vendorDepositCharge: data.vendorDepositCharge as number,
    vendorsMustPay: data.vendorsMustPay as boolean,
    vendorsMustPayDeposit: data.vendorsMustPayDeposit as boolean,
  };
};

const editEvent = (data: any) => {
  if (StringValidation.isEmptyOrNull(data?.title))
    throw new Error(`Missing event title`);
  if (StringValidation.isEmptyOrNull(data?.desc))
    throw new Error(`Missing event description`);
  if (StringValidation.isEmptyOrNull(data?.image))
    throw new Error(`Missing event image`);
  if (data?.imageCrop && StringValidation.isEmptyOrNull(data?.imageCrop))
    throw new Error(`Missing event cropped image`);
  if (StringValidation.isEmptyOrNull(data?.vendorDesc))
    throw new Error(`Missing desired vendor description`);

  if (!Array.isArray(data?.dates) || (data?.dates as any[]).length === 0)
    throw new Error(`Missing event dates`);
  if (
    !Array.isArray(data?.vendorCategories) ||
    (data?.vendorCategories as any[]).length > 5
  )
    throw new Error(`Too many vendor categories`);

  for (let date of data.dates) {
    DateValidation.createDate(date);
  }

  for (let category of data.vendorCategories) {
    if (StringValidation.isEmptyOrNull(category))
      throw new Error(`Incorrect type of vendor category`);
  }

  const address = AddressValidation.address(data?.address);

  return {
    title: data.title as string,
    desc: data.desc as string,
    image: data.image as string,
    imageCrop: data.imageCrop as string,
    dates: data.dates as ICreateDate[],
    address,
    vendorDesc: data.vendorDesc as string,
    vendorCategories: data.vendorCategories as string[],
  };
};

const applyAsVendor = async (data: any) => {
  let depositInfo: IPayment | undefined = undefined;

  if (!ArrayValidation.isArray(data.services))
    throw new Error(`Missing vendors services`);

  for (let service of data.services as any[]) {
    ServiceValidation.isServiceDatesDto(service);
  }

  // if (data.depositInfo) {
  //   depositInfo = PaymentValidation.paymentInfo(data.depositInfo);
  // }

  const { eventId, event } = await EventValidation.eventExists(data);

  return {
    services: data.services as IServiceDatesDto[],
    eventId,
    event,
    depositInfo,
  };
};

const createVendor = async (data: any, session: Session = null) => {
  if (!ArrayValidation.isArray(data.services))
    throw new Error(`Missing vendors services`);

  for (let service of data.services as any[]) {
    ServiceValidation.isServiceDatesDto(service);
  }
  const { eventId, event } = await EventValidation.eventExists(data, session);

  let paymentId: string | undefined = undefined;

  if (data?.paymentId) {
    if (StringValidation.isEmptyOrNull(data.paymentId))
      throw new Error(`Missing valid payment`);
    paymentId = data.paymentId as string;
  }

  return {
    services: data.services as IServiceDatesDto[],
    eventId,
    event,
    paymentId,
  };
};

const eventId = (data: any) => {
  if (StringValidation.isEmptyOrNull(data?.eventId))
    throw new Error(`Missing event id`);

  return {
    eventId: data.eventId as string,
  };
};

const eventIds = (data: any) => {
  if (!data?.eventIds || !Array.isArray(data.eventIds))
    throw new Error(`Missing event ids`);

  const eventIds: any[] = data.eventIds;

  for (let eventId of eventIds) {
    if (StringValidation.isEmptyOrNull(eventId))
      throw new Error(`Incorrect type`);
  }

  return eventIds as string[];
};

const eventExists = async (data: any, session?: Session) => {
  const { eventId } = EventValidation.eventId(data);

  const event = (await EventDB.findByIdError(eventId, session)).toEvent();

  return {
    eventId,
    event,
  };
};

const getEventValidation = (data: any) => {
  if (
    data?.all === undefined ||
    data?.all === null ||
    typeof data?.all !== "boolean"
  )
    throw new Error(`Missing argument: all`);
  if (data?.eventIds === undefined || data?.eventIds === null)
    throw new Error(`Missing argument: eventIds`);
  if (!Array.isArray(data.eventIds))
    throw new Error(`Invalid argument type: eventIds`);

  let location = undefined;

  if (data?.location) {
    const latlng = AddressValidation.hasLatLng(data.location);

    if (!NumberValidation.isNumber(data.location?.radius))
      throw new Error(`Incorrect radius type`);

    location = {
      ...latlng,
      radius: data.location.radius as number,
    };
  }

  return {
    all: data.all as boolean,
    eventIds: data.eventIds as string[],
    location,
  };
};

const updateServiceStatus = async (data: any, session?: Session) => {
  const { eventId, event } = await EventValidation.eventExists(data, session);

  if (StringValidation.isEmptyOrNull(data?.status))
    throw new Error(`Missing application status`);

  if (!EnlistableStatusValues.includes(data.status))
    throw new Error(`Invalid application status`);

  return {
    eventId,
    event,
    status: data.status as EnlistableStatus,
  };
};

const payment = (data: any) => {
  let billingDetails = undefined;
  let paymentId: string | undefined = undefined;

  if (data?.billingDetails) {
    if (StringValidation.isEmptyOrNull(data?.billingDetails?.name))
      throw new Error(`Missing card holder name`);

    const address = AddressValidation.address(data?.billingDetails?.address);

    billingDetails = {
      name: data.billingDetails.name as string,
      address,
    };
  }

  if (data?.paymentId) {
    if (StringValidation.isEmptyOrNull(data?.paymentId))
      throw new Error(`Missing payment method id`);

    paymentId = data.paymentId;
  }

  return {
    paymentMethodId: paymentId,
    billingDetails,
  };
};

const payDeposit = async (data: any) => {
  const { eventId, event } = await EventValidation.eventExists(data);

  if (!event.vendorsMustPayDeposit)
    throw new Error(`Event does not require a deposit to be paid`);

  if (event.vendorDepositCharge <= 0)
    throw new Error(`Invalid event deposit amount`);

  return {
    ...payment(data),
    eventId,
    event,
  };
};

const payVendorFee = async (data: any) => {
  const { eventId, event } = await EventValidation.eventExists(data);

  if (!event.vendorsMustPay)
    throw new Error(`Event does not require a deposit to be paid`);

  if (event.vendorCharge <= 0) throw new Error(`Invalid event deposit amount`);

  return {
    ...payment(data),
    ...ServiceValidation.serviceId(data),
    eventId,
    event,
  };
};

const updateVendorPayment = (data: any) => {
  const { eventId } = EventValidation.eventId(data);
  const { serviceId } = ServiceValidation.serviceId(data);
  const paymentInfo = PaymentValidation.paymentInfo(data?.paymentInfo);

  return {
    eventId,
    serviceId,
    paymentInfo,
  };
};

const initPayment = async (data: any, session: Session = null) => {
  const eventInfo = await eventExists(data, session);
  const { user: organizer } = await UserValidation.mustBeAuth(
    { userId: eventInfo.event.organizerId },
    session
  );
  const userInfo = await UserValidation.mustBeAuth(data, session);

  if (!eventInfo.event.vendorsMustPayDeposit)
    throw new Error(`Event does not require a deposit to be made`);

  if (!organizer.payoutInfo)
    throw new Error(`Event organizer is not able to accept payments yet`);

  let paymentMethodId: string | undefined = undefined;
  let billingDetails:
    | {
        name: string;
        address: IAddress;
      }
    | undefined = undefined;

  if (data?.paymentMethodId) {
    if (StringValidation.isEmptyOrNull(data.paymentMethodId))
      throw new Error(`Missing selected payment method`);
    paymentMethodId = data.paymentMethodId as string;
  }

  if (data?.billingDetails) {
    billingDetails = EventValidation.billingDetails(data?.billingDetails);
  }

  return {
    ...eventInfo,
    ...userInfo,
    organizer,
    paymentMethodId,
    billingDetails,
  };
};

const billingDetails = (rawData: any) => {
  if (StringValidation.isEmptyOrNull(rawData?.name))
    throw new Error(`Missing card holders name`);

  const address = AddressValidation.address(rawData?.address);

  return {
    name: rawData.name as string,
    address,
  };
};

const EventValidation = {
  createEventValidation,
  editEvent,
  getEventValidation,

  applyAsVendor,
  createVendor,

  eventId,
  eventIds,
  eventExists,
  updateServiceStatus,
  payDeposit,
  payVendorFee,
  updateVendorPayment,

  initPayment,
  billingDetails,
};

export default EventValidation;
