import React, {useEffect, useState} from 'react';
import {IAuthorReview} from '../../interfaces/review';
import useSocket from '../utils/useSocket';
import useLoadingError from '../utils/useLoadingError';
import useFetch from '../utils/useFetch';

type UseGetReview = {
  reviewId?: string;
};

const useGetReview = ({reviewId}: UseGetReview) => {
  const {loading, startLoad, endLoad, error, setError, clear} =
    useLoadingError();
  const [review, setReview] = useState<IAuthorReview | undefined>(undefined);

  const {get} = useFetch();

  useEffect(() => {
    getReview();
  }, [reviewId]);

  const getReview = async () => {
    if (!reviewId) return;

    startLoad();

    const res = await get<{review: IAuthorReview}>(`/review/${reviewId}`);

    endLoad();
    if (res.err || !res.data)
      return setError(res.err ?? 'Internal service error');

    setReview(res.data.review);
  };

  return {
    review,
    loading,
    getReview,
  };
};

export default useGetReview;
