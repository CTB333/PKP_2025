// TODO: Refactor all logic handling in controllers into
// modular files grouped by major data structure

import EventLogic from "./events";
import UserLogic from "./users";
import AdminLogic from "./admins";
import AddressLogic from "./addresses";

const BuisnessLogic = {
  Events: EventLogic,
  Users: UserLogic,
  Admins: AdminLogic,
  Adresses: AddressLogic
};

export default BuisnessLogic;
