import React, {useEffect, useState} from 'react';
import PageScroll from '../../components/PageScroll';
import useSocket from '../utils/useSocket';
import {IAuthorReview, IReview} from '../../interfaces/review';
import useLoadingError from '../utils/useLoadingError';
import toString from '../../utils/toString';
import useErrorSnackBar from '../snackbar/useErrorSnackBar';
import useFetch from '../utils/useFetch';

type UseGetReviews = {
  eventId?: string;
  serviceId?: string;
  authorId?: string;
  subjectId?: string;
  onError?: (err: string) => void;
};

const useGetReviews = ({
  authorId,
  eventId,
  serviceId,
  subjectId,
  onError = () => {},
}: UseGetReviews) => {
  const params = {
    authorId,
    eventId,
    serviceId,
    subjectId,
  };

  const [reviews, setReviews] = useState<IAuthorReview[]>([]);

  const {loading, startLoad, endLoad} = useLoadingError();
  const {post} = useFetch();

  useEffect(() => {
    getReviews();
  }, [toString(params)]);

  const getReviews = async () => {
    const data = {...params};

    startLoad();

    const res = await post<{reviews: IAuthorReview[]}>('/review/get', data);

    endLoad();
    if (res.err || !res.data)
      return onError(res.err ?? 'Internal service error');

    setReviews(res.data.reviews);
  };

  return {
    loading,
    reviews,
    getReviews,
  };
};

export default useGetReviews;
