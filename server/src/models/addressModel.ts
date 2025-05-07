import { prop } from "@typegoose/typegoose";
import { IAddress } from "../interfaces/address";

export class Address implements IAddress {
  @prop({ type: String, required: true })
  street: string;
  @prop({ type: String, required: true })
  city: string;
  @prop({ type: String, required: true })
  postal: string;
  @prop({ type: String, required: true })
  state: string;
  @prop({ type: String, required: true })
  country: string;
  @prop({ type: Number, required: true })
  lat: number;
  @prop({ type: Number, required: true })
  lng: number;

  constructor(props: IAddress) {
    this.street = props.street;
    this.city = props.city;
    this.postal = props.postal;
    this.state = props.state;
    this.country = props.country;
    this.lat = props.lat;
    this.lng = props.lng;
  }

  toAddress() {
    return new Address(this);
  }

  toString() {
    return `${this.street} ${this.city}, ${this.state} ${this.postal}, ${this.country}`;
  }
}
