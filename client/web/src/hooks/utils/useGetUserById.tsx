import { useCallback } from "react";
import { IUser } from "../../interfaces";
import { toString } from "../../utility";

type UseGetUserByIdProps = {
  users?: IUser[];
};

export const useGetUserById = ({ users }: UseGetUserByIdProps) => {
  const getUser = useCallback(
    (userId: string) => {
      if (!users) return;
      const user = users.find((user) => userId === user.userId);
      return user;
    },
    [toString(users)]
  );

  return getUser;
};
