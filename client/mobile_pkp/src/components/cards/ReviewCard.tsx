import React from 'react';
import {TouchableOpacity, View} from 'react-native';
import CONSTANTS from '../../constants/Constants';
import {IAuthorReview, IReview} from '../../interfaces/review';
import {Avatar, Surface, Text, useTheme} from 'react-native-paper';
import STYLES from '../../styles';
import {SCREEN_HEIGHT, SCREEN_WIDTH} from '@gorhom/bottom-sheet';
import FiveStarInputs from '../inputs/FiveStarInputs';
import Spacing from '../Spacing';
import {userInitials} from '../../utils/toString';

type ReviewCard = IAuthorReview & {
  fullSize?: boolean;
  onPress?: () => void;
};

const ReviewCard = ({
  author,
  title,
  desc,
  rating,
  fullSize,
  onPress,
}: ReviewCard) => {
  const theme = useTheme();

  return (
    <TouchableOpacity activeOpacity={0.8} onPress={onPress}>
      <Surface
        style={[
          // STYLES.border,
          {
            width: fullSize ? '100%' : SCREEN_WIDTH * 0.75,
            height: SCREEN_HEIGHT * 0.2,
            padding: 15,
            backgroundColor: theme.colors.background,
            borderRadius: theme.roundness,
          },
        ]}>
        <View
          style={[STYLES.row, STYLES.center, {justifyContent: 'flex-start'}]}>
          <Avatar.Text
            size={CONSTANTS.icons.size.normal * 3}
            label={userInitials(author)}
          />
          <Spacing horizontal={15} />
          <View>
            <Text style={[STYLES.bold]} variant="titleMedium">
              {author.userName}
            </Text>
            <Spacing vertical={5} />
            <FiveStarInputs
              size={CONSTANTS.icons.size.normal * 1.5}
              value={rating}
            />
          </View>
        </View>
        <Spacing vertical={10} />
        <View>
          <Text style={[STYLES.bold]} variant="titleMedium">
            {title}
          </Text>
          <Spacing vertical={5} />
          <Text numberOfLines={3} variant="titleSmall">
            {desc}
          </Text>
        </View>
      </Surface>
    </TouchableOpacity>
  );
};

export default ReviewCard;
