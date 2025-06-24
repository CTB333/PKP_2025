// TODO: Refactor all logic handling in controllers into
// modular files grouped by major data structure

import EventLogic from "./events";
import UserLogic from "./users";
import AdminLogic from "./admins";

const BuisnessLogic = {
  Events: EventLogic,
  Users: UserLogic,
  Admins: AdminLogic,
};

export default BuisnessLogic;
