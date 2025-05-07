import { Stack } from "@mui/material";
import { DashboardPage } from "../components";
import { useAdminUsersPage } from "../../../hooks";
import { LoadingPage } from "../../";
import { UserRows } from "../../../components";

export const UsersPage = () => {
  const { users, loading, toUser } = useAdminUsersPage();

  if (loading) return <LoadingPage />;

  return (
    <DashboardPage>
      <Stack flex={1} position={"relative"} width={"100%"} height={"100%"}>
        <UserRows users={users} onPress={toUser} />
      </Stack>
    </DashboardPage>
  );
};
