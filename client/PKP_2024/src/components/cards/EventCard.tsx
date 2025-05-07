import React from 'react';
import {IEvent} from '../../interfaces/event';
import LargeImageTitleDescCard, {
  LargImageTitleDescCardStyling,
} from './LargeImageTitleDescCard';
import {areApplicationsClosed} from '../../utils/event';

type EventCardProps = IEvent &
  LargImageTitleDescCardStyling & {
    loading?: boolean;
    onPress?: () => void;
    vendorTimer?: boolean;
  };

const EventCard = (props: EventCardProps) => {
  const {
    title,
    desc,
    loading,
    image,
    imageCrop,
    isActive,
    outline,
    vendorTimer,
    vendorAppOpenUntil,
    onPress,
  } = props;
  return (
    <LargeImageTitleDescCard
      title={title ?? ''}
      desc={desc ?? ''}
      image={imageCrop ?? image}
      isActive={isActive}
      loading={loading}
      outline={outline}
      onPress={onPress}
      timer={
        vendorTimer && !areApplicationsClosed(props)
          ? {
              text: 'Applications Close In:',
              time: vendorAppOpenUntil,
            }
          : undefined
      }
    />
  );
};

export default EventCard;
