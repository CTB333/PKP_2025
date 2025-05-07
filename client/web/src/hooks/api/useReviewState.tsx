import { useEffect, useState } from "react";
import { IReview } from "../../interfaces";
import { useLoadingError } from "../utils";
import { useApi } from "./useApi";

export type ReviewStateType = {
  reviews: IReview[];
  loading: boolean;

  getReviews: () => void;
};

export const useReviewState = (): ReviewStateType => {
  const [loadingState, errorState] = useLoadingError();
  const [reviews, setReviews] = useState<IReview[]>([]);

  const { postGetReviews } = useApi();

  useEffect(() => {
    getReviews();
  }, []);

  const getReviews = () => {
    loadingState.startLoad();
    postGetReviews((response) => {
      loadingState.endLoad();

      if (response.err || !response.data)
        return errorState.setErr(response?.err ?? `Internal Service Error`);

      setReviews(response.data.reviews);
    });
  };

  return {
    reviews,
    loading: loadingState.loading,

    getReviews,
  };
};
