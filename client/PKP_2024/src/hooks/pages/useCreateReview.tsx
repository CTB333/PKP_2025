import {useState} from 'react';
import {useForm} from 'react-hook-form';
import {useFormError} from '../utils/useFormError';
import {IAuthorReview, Rating, ReviewType} from '../../interfaces/review';
import useLoadingError from '../utils/useLoadingError';
import {useUserStore} from '../../stores/useUserStore';
import useErrorSnackBar from '../snackbar/useErrorSnackBar';
import useFetch from '../utils/useFetch';

type CreateReviewData = {
  title: string;
  desc: string;
};

type UseCreateReview = {
  type: ReviewType;
  subjectId: string;
  eventId?: string;
  serviceId?: string;
  navigate: () => void;
};

const useCreateReview = ({
  type,
  subjectId,
  eventId,
  serviceId,
  navigate,
}: UseCreateReview) => {
  const {user} = useUserStore();

  const [rating, setRating] = useState<Rating>(0);

  const {loading, error, setError, startLoad, endLoad, clear} =
    useLoadingError();
  useErrorSnackBar({error, clear});
  const {
    control,
    handleSubmit,
    formState: {errors, submitCount},
    clearErrors,
  } = useForm<CreateReviewData>({
    defaultValues: {
      title: '',
      desc: '',
    },
  });
  useFormError({errors, clearErrors, submitCount});

  const {post} = useFetch();

  const submit = handleSubmit(async formData => {
    const data = {
      ...formData,
      rating,
      authorId: user.userId,
      subjectId,
      type,
      eventId,
      serviceId,
    };

    startLoad();

    const res = await post<{review: IAuthorReview}>('/review/create', data);

    endLoad();
    if (res.err || !res.data)
      return setError(res.err ?? 'Internal service error');

    navigate();
  });

  return {
    loading,
    error,

    control,

    rating,

    submit,
    setError,
    setRating,
  };
};

export default useCreateReview;
