import React from "react";
import { ExtendedRows } from "./ExtendedRows";
import { IReview, IUser } from "../../../interfaces";
import { ReviewRows } from "../ReviewRows";

type ReviewRowsExtendedProps = {
  reviews: IReview[];
  users: IUser[];
  emptyString?: string;
  onPress?: (review: IReview) => void;
};

export const ReviewRowsExtended = ({
  reviews,
  users,
  emptyString = "No reviews found",
  onPress,
}: ReviewRowsExtendedProps) => {
  return (
    <ExtendedRows showEmpty={reviews.length === 0} emptyString={emptyString}>
      <ReviewRows
        absolute={false}
        users={users}
        reviews={reviews}
        onPress={onPress}
      />
    </ExtendedRows>
  );
};
