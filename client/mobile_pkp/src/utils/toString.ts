import {IAddress, ICreateAddress} from '../interfaces/address';
import {ICreateDate} from '../interfaces/dates';
import {IUser} from '../interfaces/user';

const toString = (data: any) => JSON.stringify(data, null, 2);

export const addressToString = (address?: ICreateAddress | IAddress) => {
  return address
    ? `${address.street} ${address.city}, ${address.state} ${address.postal}, ${address.country}`
    : ``;
};

export const dateToLocalTimeString = (date: Date, hour12: boolean = true) =>
  date.toLocaleTimeString([], {
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: hour12,
  });

export const dateToLocalDateTime = (date: Date) => date.toLocaleDateString();

export const dateToTimeString = (date: Date, hour12: boolean = true) =>
  date.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });

export const createdDateToString = (date: ICreateDate) => ({
  start: dateToLocalTimeString(new Date(date.start)),
  end: dateToLocalTimeString(new Date(date.end)),
});

export const userInitials = (user: IUser) =>
  `${user.firstName[0]}${user.lastName[0]}`.toUpperCase();

export const cutString = (str: string, maxLength: number = 15) => {
  if (str.length <= maxLength) return str;

  let cut = str.slice(0, maxLength - 3);

  return cut + '...';
};

export const capitalize = (str: string) => {
  if (!str) {
    return '';
  }
  return str
    .toLowerCase()
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

export default toString;
