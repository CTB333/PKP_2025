import {
  CompanyStructure,
  IBankAccount,
  IPayout,
  PayoutInfoStructure,
} from "../interfaces/payout";
import { IPayoutInfo, PayoutInfoBuisnessType } from "../interfaces/payout";
import { modelOptions, prop, PropType } from "@typegoose/typegoose";

@modelOptions({
  schemaOptions: {
    _id: false,
  },
})
export class BankAccount implements IBankAccount {
  @prop({ type: String, required: false })
  bankAccountId: string;
  @prop({ type: String, required: false })
  name: string;
  @prop({ type: String, required: false })
  currency: string;
  @prop({ type: String, required: false })
  last4: string;
  @prop({ type: String, required: false })
  routingNumber: string;
  @prop({ type: String, required: false })
  country: string;
  @prop({ type: Boolean, required: true })
  isValid: boolean;

  constructor(props: IBankAccount) {
    this.bankAccountId = props.bankAccountId;
    this.name = props.name;
    this.currency = props.currency;
    this.last4 = props.last4;
    this.routingNumber = props.routingNumber;
    this.country = props.country;
    this.isValid = props.isValid;
  }
}

@modelOptions({
  schemaOptions: {
    _id: false,
  },
})
export class Payout implements IPayout {
  @prop({ type: String, required: true })
  payoutId: string;
  @prop({ type: Number, required: true })
  amount: number;
  @prop({ type: BankAccount, required: true })
  bankAccount: IBankAccount;
  @prop({ type: Number, required: true })
  createdOn: number;
  @prop({ type: String, required: true })
  userId: string;
  @prop({ type: () => [String], required: true }, PropType.ARRAY)
  paymentIds: string[];

  constructor(props: IPayout) {
    this.payoutId = props.payoutId;
    this.amount = props.amount;
    this.bankAccount = props.bankAccount;
    this.createdOn = props.createdOn;
    this.userId = props.userId;
    this.paymentIds = props.paymentIds;
  }
}

@modelOptions({
  schemaOptions: {
    _id: false,
  },
})
export class PayoutInfo implements IPayoutInfo {
  @prop({ type: String, required: false })
  connectId: string;
  @prop({ type: String, required: false })
  taxId: string;
  @prop({ type: String, required: false })
  buisnessType: PayoutInfoBuisnessType;
  @prop({ type: String, required: false })
  structure: PayoutInfoStructure | "";
  @prop({ type: String, required: false })
  companyName: string;
  @prop({ type: String, required: false })
  companyUrl: string;
  @prop(
    { type: Payout, required: true, _id: false, default: [] },
    PropType.ARRAY
  )
  payouts: IPayout[];
  @prop({ type: Boolean, required: true })
  hasUrl: boolean;
  @prop({ type: Boolean, required: true })
  isValid: boolean;

  constructor(props: IPayoutInfo) {
    this.connectId = props.connectId;
    this.taxId = props.taxId;
    this.buisnessType = props.buisnessType;
    this.structure = props.structure;
    this.companyName = props.companyName;
    this.companyUrl = props.companyUrl;
    this.payouts = props.payouts;
    this.hasUrl = props.hasUrl;
    this.isValid = props.isValid;
  }

  toPayoutInfo() {
    return new PayoutInfo(this);
  }
}

// export class IndividualPayoutInfo
//   extends PayoutInfo
//   implements IIndividualPayoutInfo
// {
//   @prop({ type: String, required: true })
//   buisnessType: PayoutInfoBuisnessType.Individual;

//   constructor(props: Optional<IIndividualPayoutInfo, "buisnessType">) {
//     super({ ...props, buisnessType: PayoutInfoBuisnessType.Individual });
//     this.buisnessType = PayoutInfoBuisnessType.Individual;
//   }

//   toPayoutInfo() {
//     return new IndividualPayoutInfo(this);
//   }
// }

// export class CompanyPayoutInfo
//   extends PayoutInfo
//   implements ICompanyPayoutInfo
// {
//   @prop({ type: String, required: true })
//   buisnessType: PayoutInfoBuisnessType.Company;

//   constructor(props: Optional<ICompanyPayoutInfo, "buisnessType">) {
//     super({ ...props, buisnessType: PayoutInfoBuisnessType.Company });
//     this.buisnessType = PayoutInfoBuisnessType.Company;
// this.structure = props.structure;
// this.companyName = props.companyName;
// this.hasUrl = props.hasUrl;
// this.companyUrl = props.companyUrl;
//   }

//   toPayoutInfo() {
//     return new CompanyPayoutInfo(this);
//   }
// }

// export class NonProfitPayoutInfo
//   extends PayoutInfo
//   implements INonProfitPayoutInfo
// {
//   @prop({ type: String, required: true })
//   buisnessType: PayoutInfoBuisnessType.NonProfit;
//   @prop({ type: String, required: true })
//   structure: NonProfitStructure;
//   @prop({ type: String, required: true })
//   companyName: string;

//   constructor(props: Optional<INonProfitPayoutInfo, "buisnessType">) {
//     super({ ...props, buisnessType: PayoutInfoBuisnessType.NonProfit });
//     this.buisnessType = PayoutInfoBuisnessType.NonProfit;
//     this.structure = props.structure;
//     this.companyName = props.companyName;
//   }

//   toPayoutInfo() {
//     return new NonProfitPayoutInfo(this);
//   }
// }

// export class GovernmentPayoutInfo
//   extends PayoutInfo
//   implements IGovernmentPayoutInfo
// {
//   @prop({ type: String, required: true })
//   buisnessType: PayoutInfoBuisnessType.Government;
//   @prop({ type: String, required: true })
//   structure: GovernmentStructure;
//   @prop({ type: String, required: true })
//   companyName: string;

//   constructor(props: Optional<IGovernmentPayoutInfo, "buisnessType">) {
//     super({ ...props, buisnessType: PayoutInfoBuisnessType.Government });
//     this.buisnessType = PayoutInfoBuisnessType.Government;
//     this.structure = props.structure;
//     this.companyName = props.companyName;
//   }

//   toPayoutInfo() {
//     return new GovernmentPayoutInfo(this);
//   }
// }
