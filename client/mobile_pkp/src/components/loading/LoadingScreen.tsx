import React from 'react';
import {View} from 'react-native';
import EventLoading from '../EventLoading';
import PageScroll from '../PageScroll';
import {LoadingCards} from '../cards/LoadingCards';

export enum LoadingScreenType {
  Event = 'Event',
  Cards = 'Cards',
}

type LoadingScreenProps = {
  type?: LoadingScreenType;
};

const LoadingScreen = ({
  type = LoadingScreenType.Event,
}: LoadingScreenProps) => {
  if (type === LoadingScreenType.Event) return <EventLoading loading />;
  return (
    <PageScroll>
      <LoadingCards />
    </PageScroll>
  );
};

export default LoadingScreen;
