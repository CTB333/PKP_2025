import React from 'react';
import PageScroll from '../../components/PageScroll';
import useHeader from '../../hooks/components/useHeader';
import {CreateFeedbackScreenProps} from '../../navigation/TypesScreens';
import {PageNames} from '../../navigation/PageNames';
import useCreateFeedbackPage from '../../hooks/pages/useCreateFeedbackPage';
import PageScrollFAB from '../../components/buttons/PageScrollFAB';
import Input from '../../components/inputs/Input';
import PageLoading from '../../components/PageLoading';

const CreateFeedbackPage = ({navigation}: CreateFeedbackScreenProps) => {
  useHeader({
    leftIcons: [{icon: 'arrow-left', onPress: () => navigation.goBack()}],
    rightIcons: [],
    title: `Leave Feedback`,
    pageName: PageNames.CreateFeedback,
  });

  const {loading, comment, setComment, submit} = useCreateFeedbackPage({
    navigation,
  });

  if (loading) return <PageLoading />;

  return (
    <PageScroll
      outside={<PageScrollFAB icon="plus" label="Submit" onPress={submit} />}>
      <Input
        placeHolder="Comment"
        value={comment}
        setValue={setComment}
        multiLine
      />
    </PageScroll>
  );
};

export default CreateFeedbackPage;
