import { useParams } from "react-router";
import { useData } from "../../providers";

export const useUserPage = () => {
  const { userId } = useParams();
  const {
    eventState: { events: allEvents },
    serviceState: { services: allServices },
    paymentState: { payments: allPayments },
    userState: { users: allUsers },
  } = useData();

  const user = allUsers.find((user) => user.userId === userId);

  const events = allEvents.filter((event) =>
    user?.events.includes(event.eventId)
  );
  const services = allServices.filter((service) =>
    user?.services.includes(service.serviceId)
  );
  const payments = allPayments.filter(
    (payment) => payment.buyerId === user?.userId
  );
  const payouts = user?.payoutInfo.payouts;

  return {
    user,
    events,
    services,
    payments,
    payouts,
  };
};
