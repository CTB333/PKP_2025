// TODO: Refactor all logic handling in controllers into
// modular files grouped by major data structure

import EventLogic from "./events";
import UserLogic from "./users";

const BuisnessLogic = {
  Events: EventLogic,
  Users: UserLogic,
};

export default BuisnessLogic;
