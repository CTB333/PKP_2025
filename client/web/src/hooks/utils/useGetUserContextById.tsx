import { useUsersContext } from "../../providers";

type UseGetUserContextByIdProps = {
  userId?: string;
};

export const useGetUserContextById = (props?: UseGetUserContextByIdProps) => {
  const { users, loading } = useUsersContext();
  const user = users.find((user) => user.userId === props?.userId);

  return {
    users,
    loading,
    user,
  };
};
