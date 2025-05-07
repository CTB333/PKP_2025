import React from 'react';
import PageScroll from '../../components/PageScroll';
import {CreateReviewScreenProps} from '../../navigation/TypesScreens';
import useHeader from '../../hooks/components/useHeader';
import useCreateReview from '../../hooks/pages/useCreateReview';
import FormInput from '../../components/inputs/FormInput';
import Spacing from '../../components/Spacing';
import FiveStarInputs from '../../components/inputs/FiveStarInputs';
import {View} from 'react-native';
import STYLES from '../../styles';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {FAB, useTheme} from 'react-native-paper';
import {PageNames} from '../../navigation/PageNames';

const CreateReview = ({navigation, route}: CreateReviewScreenProps) => {
  const theme = useTheme();
  const {bottom} = useSafeAreaInsets();
  const {loading, error, control, rating, submit, setError, setRating} =
    useCreateReview({...route.params, navigate: () => navigation.goBack()});

  useHeader({
    pageName: PageNames.CreateReview,
    leftIcons: [
      {
        icon: 'arrow-left',
        onPress: () => {
          navigation.goBack();
        },
      },
    ],
    rightIcons: [],
    title: `Create Review`,
  });

  return (
    <PageScroll
      outside={
        <View style={[STYLES.absolute, {right: 20, bottom: bottom}]}>
          <FAB
            onPress={loading ? undefined : submit}
            color={theme.colors.background}
            style={{
              backgroundColor: loading
                ? theme.colors.surfaceDisabled
                : theme.colors.primary,
            }}
            loading={loading}
            label={`Submit`}
          />
        </View>
      }>
      <FiveStarInputs value={rating} setValue={setRating} />
      <Spacing vertical={10} />
      <FormInput control={control} name="title" placeHolder="Review Title" />
      <Spacing vertical={10} />
      <FormInput
        control={control}
        name="desc"
        placeHolder="Review Content"
        multiLine
        maxHeight={400}
      />
    </PageScroll>
  );
};

export default CreateReview;
