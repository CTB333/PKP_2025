import React from 'react';
import FormHeader from './FormHeader';
import {IAuthorReview} from '../interfaces/review';
import {ScrollView, View} from 'react-native';
import STYLES from '../styles';
import ReviewCard from './cards/ReviewCard';
import Spacing from './Spacing';
import {ActivityIndicator, Text, useTheme} from 'react-native-paper';

type ReviewListProps = {
  loading?: boolean;
  reviews: IAuthorReview[];
  onPress?: (reviewId: string) => void;
};

const ReviewList = ({reviews, loading, onPress}: ReviewListProps) => {
  const theme = useTheme();
  return (
    <>
      <FormHeader leftAlign title={'Reviews'} spaceUnder={20} />
      {loading && (
        <View style={[STYLES.center]}>
          <ActivityIndicator color={theme.colors.primary} size={'large'} />
        </View>
      )}
      {!loading && reviews.length > 0 && (
        <ScrollView horizontal style={[{paddingBottom: 15, paddingLeft: 10}]}>
          {reviews.map(review => (
            <View key={review.reviewId} style={[STYLES.row]}>
              <ReviewCard
                {...review}
                onPress={onPress ? () => onPress(review.reviewId) : undefined}
              />
              <Spacing horizontal={15} />
            </View>
          ))}
        </ScrollView>
      )}
      {!loading && reviews.length === 0 && (
        <View style={[STYLES.center]}>
          <Text variant="titleSmall">There are no current reviews yet</Text>
        </View>
      )}
    </>
  );
};

export default ReviewList;
