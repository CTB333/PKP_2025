import { useData, useUserContext } from "../../providers";
import { useNavigate } from "react-router";
import { IEvent, IPayment, IPayout, IReview, IService } from "../../interfaces";

export const useUserPosts = () => {
  const navigate = useNavigate();

  const { user } = useUserContext();
  const {
    eventState: { events: allEvents },
    serviceState: { services: allServices },
    paymentState: { payments: allPayments },
    userState: { users: allUsers },
    reviewState: { reviews: allReviews },
  } = useData();

  const events = allEvents.filter((event) =>
    user?.events.includes(event.eventId)
  );
  const services = allServices.filter((service) =>
    user?.services.includes(service.serviceId)
  );
  const payments = allPayments.filter(
    (payment) => payment.buyerId === user?.userId
  );
  const reviews = allReviews.filter(
    (review) => review.subjectId === user.userId
  );
  const payouts = user?.payoutInfo.payouts;

  const toEvent = (event: IEvent) => navigate(`/admin/events/${event.eventId}`);

  const toService = (service: IService) =>
    navigate(`/admin/services/${service.serviceId}`);

  const toReview = (review: IReview) =>
    navigate(`/admin/reviews/${review.reviewId}`);

  const toPayment = (payment: IPayment) =>
    navigate(`/admin/payments/${payment.paymentId}`);

  const toPayout = (payout: IPayout) =>
    navigate(`/admin/payouts/${payout.payoutId}`);

  return {
    allUsers,
    user,
    events,
    services,
    payments,
    payouts,
    reviews,

    toEvent,
    toService,
    toReview,
    toPayment,
    toPayout,
  };
};
