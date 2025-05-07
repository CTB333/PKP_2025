export enum AdminType {
  Super = "Super",
  Regular = "Regular",
}

export type IAdmin = {
  adminId: string;
  userName: string;
  password: string;
  adminType: AdminType;
};
