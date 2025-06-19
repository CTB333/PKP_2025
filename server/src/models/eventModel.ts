import {
  PropType,
  getModelForClass,
  modelOptions,
  prop,
} from "@typegoose/typegoose";
import { IEvent } from "../interfaces/event";
import { EventDate } from "./dateModel";
import { Address } from "./addressModel";
import { EnlistableService } from "./enlistableModel";
import { IEnlistableService } from "../interfaces/enlistable";
import ImageUtils from "../utils/ImageUtils";
import { IEventDate } from "../interfaces/dates";
import { IAddress } from "../interfaces/address";
import { IPrice } from "../interfaces/price";
import { Price } from "./priceModel";

@modelOptions({ schemaOptions: { collection: "Events" } })
export class Event implements IEvent {
  @prop({ type: String, required: true, unique: true })
  eventId: string;
  @prop({ type: String, required: true })
  title: string;
  @prop({ type: String, required: true })
  desc: string;
  @prop({ type: () => [EventDate], required: true, _id: false }, PropType.ARRAY)
  dates: IEventDate[];
  @prop({ type: String, required: true })
  organizerId: string;
  @prop({ type: String, required: true })
  image: string;
  @prop({ type: String, required: false })
  imageCrop?: string;
  @prop({ type: () => Address, required: true })
  address: IAddress;
  @prop(
    { type: () => [EnlistableService], required: true, _id: false },
    PropType.ARRAY
  )
  vendors: IEnlistableService[];
  @prop({ type: String, required: true })
  vendorDesc: string;
  @prop({ type: () => [String], required: true }, PropType.ARRAY)
  vendorCategories: string[];
  @prop({ type: Number, required: true })
  vendorAppOpenUntil: number;
  @prop({ type: () => [Price], required: true, _id: false }, PropType.ARRAY)
  pricing: IPrice[];
  @prop({ type: Number, required: true })
  vendorCharge: number;
  @prop({ type: Number, required: true })
  vendorDepositCharge: number;
  @prop({ type: Boolean, required: true })
  vendorsMustPay: boolean;
  @prop({ type: Boolean, required: true })
  vendorsMustPayDeposit: boolean;
  @prop({ type: Number, required: true, default: () => new Date().getTime() })
  lastUpdated: number;

  constructor(props: IEvent) {
    this.eventId = props.eventId;
    this.title = props.title;
    this.desc = props.desc;
    this.dates = props.dates;
    this.organizerId = props.organizerId;
    this.image = props.image;
    this.imageCrop = props.imageCrop;
    this.address = props.address;
    this.vendors = props.vendors;
    this.vendorDesc = props.vendorDesc;
    this.vendorCategories = props.vendorCategories;
    this.vendorAppOpenUntil = props.vendorAppOpenUntil;
    this.pricing = props.pricing;
    this.vendorCharge = props.vendorCharge;
    this.vendorDepositCharge = props.vendorDepositCharge;
    this.vendorsMustPay = props.vendorsMustPay;
    this.vendorsMustPayDeposit = props.vendorsMustPayDeposit;
    this.lastUpdated = props.lastUpdated;
  }

  toEvent() {
    return new Event(this);
  }

  toClientEvent() {
    const image = this.image.includes("https")
      ? this.image
      : ImageUtils.toUri(this.image) ?? "";
    const imageCrop = this.image.includes("https")
      ? this.imageCrop
      : ImageUtils.toUri(this.imageCrop);
    const event = this.toEvent();
    event.image = image;
    event.imageCrop = imageCrop;
    return event;
  }
}

export const EventModel = getModelForClass(Event);
