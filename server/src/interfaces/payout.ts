export enum PayoutInfoBuisnessType {
  Individual = "individual",
  Company = "company",
  NonProfit = "non_profit",
  Government = "government_entity",
}

export const ALL_PAYOUT_INFO_BUISNESS_TYPES: string[] = [
  PayoutInfoBuisnessType.Individual,
  PayoutInfoBuisnessType.Company,
  PayoutInfoBuisnessType.NonProfit,
  PayoutInfoBuisnessType.Government,
];

export enum IndividualCompanyStructure {
  Proprietorship = "sole_proprietorship",
  LLC = "single_member_llc",
}

export const ALL_INDIVIDUAL_COMPANY_STRUCTURE: string[] = [
  IndividualCompanyStructure.Proprietorship,
  IndividualCompanyStructure.LLC,
];

export enum CompanyStructure {
  MultiMemberLLC = "multi_member_llc",

  PrivatePartnership = "private_partnership",
  PrivateCorporation = "private_corporation",

  Unincorporated = "unincorporated_association",

  PublicPartnership = "public_partnership",
  PublicCorporation = "public_corporation",
}

export const ALL_COMPANY_STRUCTURE: string[] = [
  CompanyStructure.MultiMemberLLC,
  CompanyStructure.PrivatePartnership,
  CompanyStructure.PrivateCorporation,
  CompanyStructure.Unincorporated,
  CompanyStructure.PublicPartnership,
  CompanyStructure.PublicCorporation,
];

export enum NonProfitStructure {
  Incorporated = "incorporated_non_profit",
  Unincorporated = "unincorporated_non_profit",
}

export const ALL_NON_PROFIT_STRUCTURE: string[] = [
  NonProfitStructure.Incorporated,
  NonProfitStructure.Unincorporated,
];

export enum GovernmentStructure {
  Unit = "governmental_unit",
  Instrumentality = "government_instrumentality",
  ExemptInstrumentality = "tax_exempt_government_instrumentality",
}

export const ALL_GOVERNMENT_STRUCTURE: string[] = [
  GovernmentStructure.Unit,
  GovernmentStructure.Instrumentality,
  GovernmentStructure.ExemptInstrumentality,
];

export type PayoutInfoStructure =
  | IndividualCompanyStructure
  | CompanyStructure
  | NonProfitStructure
  | GovernmentStructure;

export type IPayoutInfo = {
  buisnessType: PayoutInfoBuisnessType;
  structure: PayoutInfoStructure | "";

  connectId: string;

  taxId: string;
  companyName: string;
  companyUrl: string;

  payouts: IPayout[];

  hasUrl: boolean;
  isValid: boolean;
};

export type IBankAccount = {
  bankAccountId: string;
  name: string;
  currency: string;
  last4: string;
  routingNumber: string;
  country: string;
  isValid: boolean;
};

export type IPayout = {
  payoutId: string;
  amount: number;
  bankAccount: IBankAccount;
  createdOn: number;
  userId: string;
  paymentIds: string[];
};
