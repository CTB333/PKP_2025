import React from "react";
import { IReview, IUser } from "../../interfaces";
import { CardRows } from "./CardRows";
import { useGetUserById } from "../../hooks";
import { ReviewCard } from "../cards";

type ReviewRowsProps = {
  reviews: IReview[];
  users?: IUser[];
  absolute?: boolean;
  onPress?: (review: IReview) => void;
};

export const ReviewRows = ({
  reviews,
  absolute,
  users,
  onPress,
}: ReviewRowsProps) => {
  const getUserById = useGetUserById({ users });
  return (
    <CardRows
      absolute={absolute}
      data={reviews}
      mapRow={(review) => (
        <ReviewCard
          key={review.reviewId}
          review={review}
          user={getUserById(review.authorId)}
          onPress={() => onPress && onPress(review)}
        />
      )}
    />
  );
};
