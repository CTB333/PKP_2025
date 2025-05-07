import { getModelForClass, modelOptions, prop } from "@typegoose/typegoose";
import { AdminType, IAdmin } from "../interfaces/admin";

@modelOptions({
  schemaOptions: {
    collection: "Admin",
  },
})
export class Admin implements IAdmin {
  @prop({ type: String, required: true })
  adminId: string;
  @prop({ type: String, required: true })
  userName: string;
  @prop({ type: String, required: true })
  password: string;
  @prop({ type: String, required: true })
  adminType: AdminType;

  constructor(props: IAdmin) {
    this.adminId = props.adminId;
    this.userName = props.userName;
    this.password = props.password;
    this.adminType = props.adminType;
  }

  toAdmin() {
    return new Admin(this);
  }
}

export const AdminModel = getModelForClass(Admin);
