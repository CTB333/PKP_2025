import React from 'react';
import PageScroll from '../../components/PageScroll';
import {ReviewScreenProps} from '../../navigation/TypesScreens';
import useReviewPage from '../../hooks/pages/useReviewPage';
import UserImage from '../../components/UserImage';
import {userInitials} from '../../utils/toString';
import PageLoading from '../../components/PageLoading';
import Spacing from '../../components/Spacing';
import FiveStarInputs from '../../components/inputs/FiveStarInputs';
import {Text} from 'react-native-paper';
import FormHeader from '../../components/FormHeader';
import useHeader from '../../hooks/components/useHeader';
import {PageNames} from '../../navigation/PageNames';

const ReviewPage = ({navigation, route}: ReviewScreenProps) => {
  const {title, reviewId} = route.params;

  const {review, loading} = useReviewPage({reviewId});

  useHeader({
    pageName: PageNames.Review,
    leftIcons: [
      {
        icon: 'arrow-left',
        onPress: () => navigation.goBack(),
      },
    ],
    rightIcons: [],
    title: title,
  });

  if (loading || !review) return <PageLoading />;

  return (
    <PageScroll>
      <UserImage
        label={userInitials(review.author)}
        title={review.author.userName}
        subTitle={`${review.author.firstName} ${review.author.lastName}`}
      />
      <Spacing vertical={15} />
      <FiveStarInputs value={review.rating} />
      <Spacing vertical={15} />
      <FormHeader leftAlign title={review.title} />
      <Text variant="titleMedium">{review.desc}</Text>

      <Spacing vertical={150} />
    </PageScroll>
  );
};

export default ReviewPage;
