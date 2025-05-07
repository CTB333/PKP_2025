import React from "react";
import { BorderStack } from "../../../components";
import { Avatar, Divider, Stack, Typography, useTheme } from "@mui/material";
import { userInitials } from "../../../utility";
import { useUserContext } from "../../../providers";

const AVATAR_DIMS = 150;

export const UserHeader = () => {
  const theme = useTheme();
  const { user } = useUserContext();
  return (
    <Stack spacing={4}>
      <Stack
        flex={1}
        alignItems={"center"}
        justifyContent={"center"}
        spacing={2}
        width={"100%"}
      >
        <Avatar
          sx={{
            bgcolor: theme.palette.primary.main,
            width: AVATAR_DIMS,
            height: AVATAR_DIMS,
          }}
        >
          <Typography fontWeight={"bold"} variant="h2">
            {userInitials(user)}
          </Typography>
        </Avatar>

        <Stack spacing={-1}>
          <Typography textAlign={"center"} variant="h6">
            {user.userName}
          </Typography>
          <Typography
            color={theme.palette.text.secondary}
            textAlign={"center"}
            variant="body1"
          >
            {user.firstName} {user.lastName}
          </Typography>
        </Stack>

        <Divider
          sx={{ width: "100%", backgroundColor: theme.palette.text.disabled }}
        />
      </Stack>
    </Stack>
  );
};
