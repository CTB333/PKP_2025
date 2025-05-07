import { useNavigate } from "react-router";
import {
  useEventsContext,
  usePaymentContext,
  useServicesContext,
  useUsersContext,
} from "../../providers";
import { IEvent } from "../../interfaces";

export const usePaymentRelatedRecords = () => {
  const navigate = useNavigate();

  const { payment } = usePaymentContext();
  const { events } = useEventsContext();
  const { services } = useServicesContext();
  const { users } = useUsersContext();

  const event = events.find((event) => event.eventId === payment.eventId);
  const eventOrganizer = users.find(
    (user) => user.userId === event?.organizerId
  );
  const eventVendor = event?.vendors.find(
    (vendor) =>
      vendor.paymentId === payment.paymentId ||
      vendor.depositId === payment.paymentId
  );

  const service = services.find(
    (service) => service.serviceId === eventVendor?.serviceId
  );
  const serviceOrganizer = users.find(
    (user) => user.userId === eventVendor?.applicantId
  );

  const toEvent = (event: IEvent) => navigate(`/admin/events/${event.eventId}`);

  return {
    payment,
    event,
    eventOrganizer,
    serviceOrganizer,
    service,

    toEvent,
  };
};
