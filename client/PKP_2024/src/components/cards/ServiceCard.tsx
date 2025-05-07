import React from 'react';
import {IService} from '../../interfaces/service';
import LargeImageTitleDescCard, {
  LargImageTitleDescCardStyling,
} from './LargeImageTitleDescCard';

type ServiceCardProps = Partial<IService> &
  LargImageTitleDescCardStyling & {
    loading?: boolean;
    onPress?: () => void;
  };

const ServiceCard = ({
  title,
  desc,
  uri,
  uriCrop,
  loading,
  isActive,
  outline,
  onPress,
}: ServiceCardProps) => {
  return (
    <LargeImageTitleDescCard
      title={title ?? ''}
      desc={desc ?? ''}
      image={uriCrop ?? uri}
      loading={loading}
      isActive={isActive}
      outline={outline}
      onPress={onPress}
    />
  );
};

export default ServiceCard;
