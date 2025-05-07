import { useUsersContext } from "../../../providers";
import { IUser } from "../../../interfaces";
import { useNavigate } from "react-router";

export const useAdminUsersPage = () => {
  const { users, loading, getUsers } = useUsersContext();
  const navigate = useNavigate();

  const reload = () => getUsers();

  const toUser = (user: IUser) => navigate(`/admin/users/${user.userId}`);

  return {
    users,
    loading,

    reload,
    toUser,
  };
};
