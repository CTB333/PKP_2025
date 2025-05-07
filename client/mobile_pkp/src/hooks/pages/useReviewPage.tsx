import React from 'react';
import useGetReview from '../api/useGetReview';

type UseReviewPage = {
  reviewId: string;
};

const useReviewPage = ({reviewId}: UseReviewPage) => {
  const {review, loading} = useGetReview({reviewId});

  return {
    review,
    loading,
  };
};

export default useReviewPage;
