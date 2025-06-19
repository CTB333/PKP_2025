import { EnlistableStatus, EnlistableType } from "./../interfaces/enlistable";
import { IEvent } from "../interfaces/event";
import { MongoDoc, Session } from "../interfaces/mongo";
import { IServiceDatesDto } from "../interfaces/service";
import { Event, EventModel } from "../models/eventModel";
import Log from "../utils/Log";
import { AddVendorParams, IEditEventParams } from "./types/eventDbTypes";
import { Address } from "../models/addressModel";
import { EventDate } from "../models/dateModel";
import { IEventDate } from "../interfaces/dates";
import UniqueId from "../utils/UniqueId";
import { PriceType } from "../interfaces/price";

const saveEvent = async (event: MongoDoc<Event>, session: Session = null) => {
  event.lastUpdated = new Date().getTime();
  return await event.save({ session });
};

const findById = async (eventId: string, session: Session = null) => {
  const event = await EventModel.findOne({ eventId }).session(session);
  if (event) return event as MongoDoc<Event>;
  return undefined;
};

const findByIdError = async (eventId: string, session: Session = null) => {
  const event = await findById(eventId, session);
  if (!event) throw new Error(`Event ${eventId} could not be found`);
  return event;
};

const findAll = async (session: Session = null) => {
  const events = await EventModel.find().session(session);
  return (events ?? []) as MongoDoc<Event>[];
};

const findAllByService = async (serviceId: string, session: Session = null) => {
  const events = await EventModel.find({
    vendors: { $elemMatch: { serviceId } },
  }).session(session);
  return events as MongoDoc<Event>[];
};

const getLastWeekEvents = async (session: Session = null) => {
  const today = new Date();
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(today.getDate() - 7);

  const events = await EventModel.find({
    dates: {
      $elemMatch: {
        end: { $lt: today.getTime() },
      },
      $all: {
        $elemMatch: {
          end: { $gt: sevenDaysAgo.getTime() },
        },
      },
    },
  }).session(session);

  return events as MongoDoc<Event>[];
};

const findActiveEvents = async (session: Session = null) => {
  const today = new Date();
  const events = await EventModel.find({
    dates: {
      $elemMatch: {
        end: { $gte: today.getTime() },
      },
    },
  }).session(session);
  return events as MongoDoc<Event>[];
};

const findByIdList = async (eventIds: string[], session: Session = null) => {
  return (await EventModel.find({
    eventId: { $in: eventIds },
  }).session(session)) as MongoDoc<Event>[];
};

const getApplicationEndedLastWeekEvents = async (session: Session = null) => {
  const today = new Date();
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(today.getDate() - 7);

  const events = await EventModel.find({
    vendorAppOpenUntil: {
      $lt: today.getTime(),
      $gt: sevenDaysAgo.getTime(),
    },
  }).session(session);

  return events;
};

const getAppliedToEvents = async (
  serviceId: string,
  session: Session = null
) => {
  const events = (await EventModel.find({
    vendors: {
      $elemMatch: {
        serviceId,
      },
    },
  }).session(session)) as MongoDoc<Event>[];

  return events;
};

const getEventsThatEndedWithin = async (
  daysAgo: number = 2,
  session: Session = null
) => {
  const today = new Date();
  const rangeDate = new Date();
  rangeDate.setDate(today.getDate() - daysAgo);

  const events = await EventModel.find({
    dates: {
      // Ensure every 'end' time in the 'dates' array is less than or equal to 'today'
      $not: { $elemMatch: { end: { $gt: today.getTime() } } },

      // Ensure at least one 'end' time is greater than 'rangeDate'
      $elemMatch: { end: { $gt: rangeDate.getTime() } },
    },
  }).session(session);

  return events;
};

const createEvent = async (data: IEvent, session: Session = null) => {
  const eventModel = new Event(data);

  const event = (await EventModel.create([eventModel], { session }))[0];
  return event as MongoDoc<Event>;
};

const editEvent = async (
  eventId: string,
  {
    title,
    desc,
    address,
    vendorDesc,
    vendorCategories,
    image,
    imageCrop,
    dates,

    vendorAppOpenUntil,
    vendorCharge,
    vendorDepositCharge,
    vendorsMustPay,
    vendorsMustPayDeposit,
  }: IEditEventParams,
  session: Session
) => {
  let event = await findByIdError(eventId, session);

  // Edit event content
  event.title = title;
  event.desc = desc;
  event.address = new Address(address);

  event.vendorDesc = vendorDesc;
  event.vendorCategories = vendorCategories;

  event.image = image;
  event.imageCrop = imageCrop;

  // A change has been noticed to the pricing of the event.
  // Log changes into event's pricing history
  if (
    event.vendorCharge !== vendorCharge ||
    event.vendorDepositCharge !== vendorDepositCharge ||
    event.vendorsMustPay !== vendorsMustPay ||
    event.vendorsMustPayDeposit !== vendorsMustPayDeposit
  ) {
    event.pricing = event.pricing.map((pricing) =>
      pricing.type === PriceType.Fee
        ? // A change is noticied on the event fee turn all fee logs not be enabled
          event.vendorCharge !== vendorCharge
          ? { ...pricing, enabled: false }
          : pricing
        : // A change is noticied on the event deposit turn all deposit logs not be enabled
        event.vendorDepositCharge !== vendorDepositCharge
        ? { ...pricing, enabled: false }
        : pricing
    );

    event.vendorCharge !== vendorCharge &&
      event.pricing.push({
        enabled: true,
        priceId: UniqueId(),
        type: PriceType.Fee,
        value: vendorCharge,
      });
    event.vendorDepositCharge !== vendorDepositCharge &&
      event.pricing.push({
        enabled: true,
        priceId: UniqueId(),
        type: PriceType.Deposit,
        value: vendorDepositCharge,
      });

    // Change any enabled pricing to match the edited value
    // of if vendors must pay or not for all price types
    event.pricing = event.pricing.map((pricing) => {
      if (!pricing.enabled) return pricing;
      let enabled =
        pricing.type === PriceType.Fee ? vendorsMustPay : vendorsMustPayDeposit;
      return { ...pricing, enabled };
    });
  }

  event.vendorAppOpenUntil = vendorAppOpenUntil;
  event.vendorCharge = vendorCharge;
  event.vendorDepositCharge = vendorDepositCharge;
  event.vendorsMustPay = vendorsMustPay;
  event.vendorsMustPayDeposit = vendorsMustPayDeposit;

  event.dates = dates.map((date) => {
    if (date.dateId) return new EventDate(date as IEventDate);
    return new EventDate({ ...date, dateId: UniqueId() });
  });

  // Ensure updated dates match what vendors signed up for
  const dateIds = event.dates.map((eventDate) => eventDate.dateId);
  for (let vendor of event.vendors) {
    const vendorDates = vendor.dates.filter((vendorDate) =>
      dateIds.includes(vendorDate)
    );
    vendor.dates = vendorDates;
  }

  // save event
  event = await event.save({ session });
  return event;
};

const addVendor = async (
  { eventId, applicantId, serviceDate, depositId, paymentId }: AddVendorParams,
  session: Session = null
) => {
  let event = await findByIdError(eventId, session);

  const serviceExists = event.vendors.find(
    (service) => service.serviceId === serviceDate.serviceId
  );

  if (serviceExists) throw new Error(`Service has allready applied to event`);

  event.vendors.push({
    ...serviceDate,
    applicantId,
    depositId,
    paymentId,
    status: EnlistableStatus.Waiting,
    type: EnlistableType.ServiceApplication,
  });

  event = await event.save({ session });

  return event;
};

const updateVendorDates = async (
  eventId: string,
  serviceDate: IServiceDatesDto,
  session: Session = null
) => {
  let event = await findByIdError(eventId, session);

  let serviceToUpdate = event.vendors.find(
    (service) => service.serviceId === serviceDate.serviceId
  );
  if (!serviceToUpdate) return event; // maybe we want to create the service instead

  serviceToUpdate.dates = serviceDate.dates;
  serviceToUpdate.status = EnlistableStatus.Waiting; // when a date change happens service must be re-accepted to event

  event = await event.save({ session });
  return event;
};

const removeVendor = async (
  eventId: string,
  serviceId: string,
  session: Session = null
) => {
  let event = await findByIdError(eventId, session);
  let allEnlistables = event.vendors;

  allEnlistables = allEnlistables.filter(
    (enlistable) => enlistable.serviceId !== serviceId
  );
  event.vendors = allEnlistables;

  event = await saveEvent(event, session);
  return event;
};

const updateVendorServiceStatus = async (
  eventId: string,
  serviceId: string,
  status: EnlistableStatus,
  session: Session = null
) => {
  let event = await findByIdError(eventId, session);

  event.vendors = event.vendors.map((enlistable) =>
    enlistable.serviceId === serviceId ? { ...enlistable, status } : enlistable
  );

  event = await saveEvent(event, session);
  return event;
};

const removeEvent = async (eventId: string, session: Session = null) => {
  await EventModel.deleteOne({ eventId });
};

const search = async (query: string, session: Session = null) => {
  const events = await EventModel.find({
    $or: [
      { title: { $regex: ".*" + query + ".*", $options: "i" } },
      { "address.street": { $regex: ".*" + query + ".*", $options: "i" } },
      { "address.state": { $regex: ".*" + query + ".*", $options: "i" } },
      { "address.city": { $regex: ".*" + query + ".*", $options: "i" } },
      { "address.country": { $regex: ".*" + query + ".*", $options: "i" } },
    ],
  });

  return events as MongoDoc<Event>[];
};

const updateVendorFeePayment = async (
  eventId: string,
  serviceId: string,
  vendorPaymentId: string,
  session: Session = null
) => {
  let event = await findByIdError(eventId, session);
  let service = event.vendors.find(
    (enlistable) => enlistable.serviceId === serviceId
  );

  if (!service) throw new Error(`Service could not be found`);

  let servicesFromServiceOrganizer = event.vendors.filter(
    (enlistable) => enlistable.applicantId === service.applicantId
  );

  if (!event.vendorsMustPay)
    throw new Error(`Event does not require this payment`);

  // Add vendor payment id to all found services
  service.paymentId = vendorPaymentId;

  for (let enlistable of servicesFromServiceOrganizer) {
    enlistable.paymentId = vendorPaymentId;
  }

  event = await saveEvent(event, session);
  return event;
};

const EventDB = {
  findById,
  findByIdError,
  findAll,
  findAllByService,
  findActiveEvents,
  findByIdList,

  getLastWeekEvents,
  getEventsThatEndedWithin,
  getApplicationEndedLastWeekEvents,
  getAppliedToEvents,

  createEvent,
  editEvent,
  removeEvent,

  addVendor,
  updateVendorDates,
  removeVendor,

  updateVendorFeePayment,
  updateVendorServiceStatus,

  search,
};

export default EventDB;
