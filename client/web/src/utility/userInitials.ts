import { IUser } from "../interfaces";

export const userInitials = (user: IUser) =>
  `${user.firstName[0]}${user.lastName[0]}`.toUpperCase();
