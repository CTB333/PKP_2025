import React, {useState} from 'react';
import {useUserStore} from '../../stores/useUserStore';
import useLoadingError from '../utils/useLoadingError';
import useErrorSnackBar from '../snackbar/useErrorSnackBar';
import useFetch from '../utils/useFetch';
import {CreateFeedbackScreenProps} from '../../navigation/TypesScreens';

type UseCreateFeedbackPageProps = {
  navigation: CreateFeedbackScreenProps['navigation'];
};

const useCreateFeedbackPage = ({navigation}: UseCreateFeedbackPageProps) => {
  const user = useUserStore(state => state.user);

  const {loading, setLoading, error, setError, clear} = useLoadingError();
  useErrorSnackBar({error, clear});

  const {post} = useFetch();

  const [comment, setComment] = useState('');

  const isValid = () => {
    if (comment.length === 0) return setError(`Missing comment`);
    return true;
  };

  const submit = async () => {
    if (!isValid()) return;

    setLoading(true);

    const data = {
      userId: user.userId,
      comment,
    };

    const res = await post(`/feedback/create`, data);

    setLoading(false);
    if (res.err || !res.data) return setError(`Internal service error`);

    navigation.goBack();
  };

  return {
    comment,
    setComment,
    loading,
    submit,
  };
};

export default useCreateFeedbackPage;
