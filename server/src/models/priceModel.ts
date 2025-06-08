import { prop } from "@typegoose/typegoose";
import { IPrice, PriceType } from "../interfaces/price";
import UniqueId from "../utils/UniqueId";

export class Price implements IPrice {
  @prop({ type: String, required: true })
  priceId: string;
  @prop({ type: Number, required: true })
  value: number;
  @prop({ type: Boolean, required: true })
  enabled: boolean;
  @prop({ type: String, required: true })
  type: PriceType;

  constructor(props: IPrice) {
    this.priceId = props.priceId;
    this.value = props.value;
    this.enabled = props.enabled;
    this.type = props.type;
  }

  static createFeePrice(value: number, enabled: boolean) {
    return new Price({
      priceId: UniqueId(),
      type: PriceType.Fee,
      value,
      enabled,
    });
  }

  static createDepositPrice(value: number, enabled: boolean) {
    return new Price({
      priceId: UniqueId(),
      type: PriceType.Deposit,
      value,
      enabled,
    });
  }

  toPrice() {
    return new Price(this);
  }
}
