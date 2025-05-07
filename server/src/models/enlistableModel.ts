import { PropType, prop } from "@typegoose/typegoose";
import {
  EnlistableStatus,
  EnlistableType,
  IEnlistable,
  IEnlistableService,
} from "../interfaces/enlistable";

export class Enlistable implements IEnlistable {
  @prop({ type: String, required: true })
  applicantId: string;
  @prop({ type: String, required: true })
  type: EnlistableType;
  @prop({ type: String, required: true })
  status: EnlistableStatus;

  constructor(props: IEnlistable) {
    this.applicantId = props.applicantId;
    this.type = props.type;
    this.status = props.status;
  }

  toEnlistable() {
    return new Enlistable(this);
  }
}

export class EnlistableService
  extends Enlistable
  implements IEnlistableService
{
  @prop({ type: String, required: true })
  serviceId: string;
  @prop({ type: () => [String], required: true }, PropType.ARRAY)
  dates: string[];
  @prop({ type: String, required: false })
  depositId?: string | undefined;
  @prop({ type: String, required: false })
  paymentId?: string | undefined;

  // @prop({ type: () => [Payment], required: true }, PropType.ARRAY)
  // payments: IPayment[];

  constructor(props: IEnlistableService) {
    super(props);
    this.serviceId = props.serviceId;
    this.dates = props.dates;
    this.depositId = props.depositId;
    this.paymentId = props.paymentId;

    // this.payments = props.payments;
  }

  toEnlistable(): EnlistableService {
    return new EnlistableService(this);
  }
}
