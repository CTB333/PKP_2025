import { useEffect, useState } from "react";
import { IUser } from "../../interfaces";
import { useLoadingError } from "../utils";
import { useApi } from "./useApi";

export type UserStateType = {
  users: IUser[];
  loading: boolean;

  getUsers: () => void;
};

export const useUserState = (): UserStateType => {
  const [users, setUsers] = useState<IUser[]>([]);

  const [loadingState, errorState] = useLoadingError();

  const { postGetUsers } = useApi();

  useEffect(() => {
    getUsers();
  }, []);

  const getUsers = () => {
    loadingState.startLoad();

    postGetUsers((response) => {
      loadingState.endLoad();

      if (response.err || !response.data)
        return errorState.setErr(response.err ?? "Internal Service Error");

      setUsers(response.data.users);
    });
  };

  return {
    users,
    loading: loadingState.loading,

    getUsers,
  };
};
