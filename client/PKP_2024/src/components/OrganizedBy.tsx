import React from 'react';
import {IUser} from '../interfaces/user';
import {userInitials} from '../utils/toString';
import FormHeader from './FormHeader';
import UserImage from './UserImage';

type OrganizedByProps = {
  user: IUser;
  onPress: () => void;
};

const OrganizedBy = ({user, onPress}: OrganizedByProps) => {
  return (
    <>
      <FormHeader leftAlign title={'Organized by'} />
      <UserImage
        type="small"
        label={userInitials(user)}
        title={user.userName}
        subTitle={`${user.firstName} ${user.lastName}`}
        onPress={onPress}
      />
    </>
  );
};

export default OrganizedBy;
