import addPaymentMethod from "./addPaymentMethod";
import createNotification from "./createNotification";
import deletePaymentMethod from "./deletePaymentMethod";
import getUser from "./getUser";
import getUsers from "./getUsers";
import login from "./login";
import payoutsSignUp from "./payoutsSignUp";
import setDefaultPaymentMethod from "./setDefaultPaymentMethod";
import signUpUser from "./signUpUser";
import updatePassword from "./updatePassword";
import updateUserInfo from "./updateUserInfo";
import validPassword from "./validPassword";
import viewNotifications from "./viewNotifications";

const UserController = {
  signUpUser,
  login,
  addPaymentMethod,
  deletePaymentMethod,
  getUser,
  getUsers,
  setDefaultPaymentMethod,
  updateUserInfo,
  viewNotifications,
  createNotification,
  validPassword,
  updatePassword,
  payoutsSignUp,
};

export default UserController;
