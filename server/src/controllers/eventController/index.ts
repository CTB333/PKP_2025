import createEvent from "./createEvent";
import createVendor from "./createVendor";
import editEvent from "./editEvent";
import getDeposit from "./getDeposit";
import getEvent from "./getEvent";
import getEvents from "./getEvents";
import getVendorFee from "./getVendorFee";
import initDeposit from "./initDeposit";
import initVendorPayment from "./initVendorPayment";
import removeEvent from "./removeEvent";
import removeVendor from "./removeVendor";
import updateVendorStatus from "./updateVendorStatus";

const EventController = {
  getEvents,
  getEvent,
  createEvent,
  getDeposit,
  getVendorFee,
  initDeposit,
  createVendor,
  editEvent,
  initVendorPayment,
  updateVendorStatus,
  removeEvent,
  removeVendor,
};

export default EventController;
