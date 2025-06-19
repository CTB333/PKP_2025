export enum PriceType {
  Fee = "Fee",
  Deposit = "Deposit",
}

export type IPrice = {
  priceId: string;
  value: number;
  enabled: boolean;
  type: PriceType;
};
