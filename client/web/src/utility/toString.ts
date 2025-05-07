import { IAddress, ICreateAddress } from "../interfaces";

export const toString = (data: any) => JSON.stringify(data, null, 2);

export const toStringAddress = (addy: ICreateAddress) =>
  `${addy.street} ${addy.city} ${addy.state} ${addy.postal}`;

export const logData = (title: string, data: any) => {
  console.log(title);
  console.log(toString(data));
  console.log("");
};
