import React, {useEffect} from 'react';
import {useUserStore} from '../../stores/useUserStore';
import {PastPayoutsScreenProps} from '../../navigation/TypesScreens';

type UsePastPayoutsPageProps = {
  navigation: PastPayoutsScreenProps['navigation'];
};

const usePastPayoutsPage = ({navigation}: UsePastPayoutsPageProps) => {
  const user = useUserStore(state => state.user);

  useEffect(() => {
    if (!user.payoutInfo) navigation.goBack();
  }, []);

  return {
    user,
  };
};

export default usePastPayoutsPage;
