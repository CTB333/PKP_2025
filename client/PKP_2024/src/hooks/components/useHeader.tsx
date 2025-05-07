import {View, Text} from 'react-native';
import React, {useCallback, useEffect, useRef} from 'react';
import {useFocusEffect, useRoute} from '@react-navigation/native';
import {HeaderStoreState, useHeaderStore} from '../../stores/useHeaderStore';
import useTimeoutEffect from '../utils/useTimeoutEffect';
import {PageNames} from '../../navigation/PageNames';
import useFocusedPage from '../../stores/useFocusedPage';

type UseHeader = Partial<HeaderStoreState> & {
  pageName: PageNames;
  deps?: any[];
};

const useHeader = ({
  pageName,
  title,
  subTitle,
  leftIcons,
  rightIcons,
  leftComponent,
  rightComponent,
  deps,

  onSubTitle = undefined,
}: UseHeader) => {
  const dependencies = deps ?? [];
  const focusedPage = useFocusedPage(state => state.focused);

  const {
    setTitle,
    setSubTitle,
    setOnSubTitle,
    setLeftIcons,
    setRightIcons,
    setLeftComponent,
    setRightComponents,
  } = useHeaderStore();

  useEffect(() => {
    init();
  }, [...dependencies, focusedPage]);

  useFocusEffect(
    useCallback(() => {
      init();
    }, [...dependencies, focusedPage]),
  );

  const init = () => {
    if (pageName !== focusedPage) return;

    setTitle(title);
    setSubTitle(subTitle);
    setOnSubTitle(onSubTitle);
    setLeftIcons(leftIcons ?? []);
    setRightIcons(rightIcons ?? []);
    setLeftComponent(leftComponent ?? null);
    setRightComponents(rightComponent ?? null);
  };

  return;
};

export default useHeader;
