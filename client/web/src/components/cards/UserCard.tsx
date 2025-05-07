import React, { useCallback } from "react";
import { UserCardHeader } from "../headers";
import { IUser } from "../../interfaces";
import { BasicCardContainer } from ".";

type UserCardProps = {
  user: IUser;
  subtitle?: string;
  onPress?: () => void;
};

export const UserCard = ({ user, subtitle, onPress }: UserCardProps) => {
  const totalUserPosts = useCallback(
    (user: IUser) => user.events.length + user.services.length,
    []
  );
  return (
    <BasicCardContainer onPress={onPress}>
      <UserCardHeader
        user={user}
        subtitle={subtitle ?? `${totalUserPosts(user)} total posts`}
      />
    </BasicCardContainer>
  );
};
