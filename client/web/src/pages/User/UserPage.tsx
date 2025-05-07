import React from "react";
import { Page } from "../components";
import { padding } from "../../utility";
import { UserProvider } from "../../providers";
import { useUserPage } from "../../hooks";
import { UserHeader, UserInfo, UserPosts } from "./components";
import { LoadingPage } from "../LoadingPage";
import { BackHeader } from "../../components";

export const UserPage = () => {
  const { user } = useUserPage();

  if (!user) return <LoadingPage />;

  return (
    <UserProvider user={user}>
      <Page scrollable stackProps={{ spacing: 4, ...padding({ ph: 4 }) }}>
        <BackHeader />

        <UserHeader />

        <UserInfo />

        <UserPosts />
      </Page>
    </UserProvider>
  );
};
