import React from 'react';
import {View} from 'react-native';
import useIsOpen from '../../hooks/utils/useIsOpen';
import UserImage from '../UserImage';
import {userInitials} from '../../utils/toString';
import {IUser} from '../../interfaces/user';
import {IService} from '../../interfaces/service';
import {IPayment} from '../../interfaces/payment';
import Accordion from '../Accordion';
import Spacing from '../Spacing';
import SmallImageCard from './SmallImageCard';

type ViewEventFundsUserCardProps = {
  user: IUser;
  services: IService[];
  amount: string;
  onServicePress: (serviceId: string) => void;
  onLongPress?: () => void;
};

const ViewEventFundsUserCard = ({
  user,
  services,
  amount,
  onServicePress,
  onLongPress,
}: ViewEventFundsUserCardProps) => {
  const {isOpen, toggle} = useIsOpen(false);
  return (
    <Accordion
      control={{open: isOpen, toggle}}
      header={(_isOpen, pressed) => (
        <>
          <UserImage
            type="small"
            label={userInitials(user)}
            title={`${user.userName}`}
            subTitle={`$${amount} - ${services.length} service${
              services.length > 1 ? 's' : ''
            }`}
            endIcon={isOpen ? 'chevron-up' : 'chevron-down'}
            onPress={toggle}
            onLongPress={onLongPress}
          />
          <Spacing vertical={10} />
        </>
      )}
      content={
        <>
          {services.map(service => (
            <View key={service.serviceId} style={[{paddingLeft: 15}]}>
              <SmallImageCard
                image={service.uri}
                title={service.title}
                subtitle={service.desc}
                onPress={() => onServicePress(service.serviceId)}
              />
              <Spacing vertical={10} />
            </View>
          ))}
        </>
      }
    />
  );
};

export default ViewEventFundsUserCard;
