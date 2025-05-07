import { Stack } from "@mui/material";
import {
  EventRowsExtended,
  PaymentRowsExtended,
  PayoutRowsExtended,
  ReviewRowsExtended,
  ServiceRowsExtended,
  Tabs,
} from "../../../components";
import { useUserPosts } from "../../../hooks";

export const UserPosts = () => {
  const {
    allUsers,
    reviews,
    events,
    services,
    payments,
    payouts,
    toEvent,
    toService,
    toReview,
    toPayment,
    toPayout,
  } = useUserPosts();
  return (
    <Stack>
      <Tabs
        tabs={[
          {
            title: "Events",
            page: (
              <EventRowsExtended
                key={"Events"}
                events={events}
                users={allUsers}
                emptyString="User does not have any event posts yet."
                onPress={toEvent}
              />
            ),
          },
          {
            title: "Services",
            page: (
              <ServiceRowsExtended
                key={"Services"}
                services={services}
                users={allUsers}
                emptyString="User does not have any service posts yet."
                onPress={toService}
              />
            ),
          },
          {
            title: "Reviews",
            page: (
              <ReviewRowsExtended
                key={"Reviews"}
                reviews={reviews}
                users={allUsers}
                emptyString="User does not have any reviews yet."
                onPress={toReview}
              />
            ),
          },
          {
            title: "Payments",
            page: (
              <PaymentRowsExtended
                key={"Payments"}
                payments={payments}
                users={allUsers}
                emptyString="User has not made any payments yet."
                onPress={toPayment}
              />
            ),
          },
          {
            title: "Payouts",
            page: (
              <PayoutRowsExtended
                key={"Payouts"}
                payouts={payouts}
                users={allUsers}
                emptyString="User has not initiated any payouts yet"
                onPress={toPayout}
              />
            ),
          },
        ]}
      />
    </Stack>
  );
};
