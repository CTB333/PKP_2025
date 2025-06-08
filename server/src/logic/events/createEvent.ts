import { title } from "process";
import EventDB from "../../db/eventDb";
import UserDB from "../../db/userDb";
import { IAddress } from "../../interfaces/address";
import { ICreateDate } from "../../interfaces/dates";
import { IEvent } from "../../interfaces/event";
import UniqueId from "../../utils/UniqueId";
import { Session } from "../../interfaces/mongo";
import { PriceType } from "../../interfaces/price";
import { Price } from "../../models/priceModel";

type CreateEventParams = {
  title: string;
  desc: string;
  image: string;
  imageCrop?: string;
  dates: ICreateDate[];
  address: IAddress;
  vendorDesc: string;
  vendorCategories: string[];
  vendorAppOpenUntil: number;
  vendorCharge: number;
  vendorDepositCharge: number;
  vendorsMustPay: boolean;
  vendorsMustPayDeposit: boolean;
  userId: string;
};

export const createEvent = async (
  {
    title,
    desc,
    image,
    imageCrop,
    dates,
    address,
    vendorDesc,
    vendorCategories,
    vendorAppOpenUntil,
    vendorCharge,
    vendorDepositCharge,
    vendorsMustPay,
    vendorsMustPayDeposit,
    userId,
  }: CreateEventParams,
  session: Session = null
) => {
  const eventModel: IEvent = {
    eventId: UniqueId(),
    dates: dates.map((d) => ({
      start: d.start,
      end: d.end,
      dateId: d?.dateId ?? UniqueId(),
    })),
    desc,
    title,
    organizerId: userId,
    image,
    imageCrop,
    address,

    vendors: [],
    vendorDesc,
    vendorCategories,
    vendorAppOpenUntil,
    pricing: [
      Price.createFeePrice(vendorCharge, vendorsMustPay),
      Price.createDepositPrice(vendorDepositCharge, vendorsMustPayDeposit),
    ],
    vendorCharge: vendorsMustPay ? vendorCharge : 0,
    vendorDepositCharge: vendorsMustPayDeposit ? vendorDepositCharge : 0,
    vendorsMustPay,
    vendorsMustPayDeposit,

    lastUpdated: new Date().getTime(),
  };

  const event = (
    await EventDB.createEvent(eventModel, session)
  ).toClientEvent();
  const user = (
    await UserDB.organizeEvent(event.eventId, userId, session)
  ).toUser();

  return { event, user };
};
