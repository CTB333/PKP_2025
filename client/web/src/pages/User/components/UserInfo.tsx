import { Stack, Typography } from "@mui/material";
import React from "react";
import { DetailInfoItem } from "../../../components";
import { useUserContext } from "../../../providers";
import { padding } from "../../../utility";

export const UserInfo = () => {
  const { user } = useUserContext();
  return (
    <Stack width={"100%"} spacing={2}>
      <Stack width={"100%"}>
        <Typography fontWeight={"bold"} variant="h4">
          User Info
        </Typography>
      </Stack>

      <Stack direction={"row"} alignItems={"center"}>
        <Stack flex={1} spacing={2} {...padding({ ph: 4 })}>
          <DetailInfoItem label="Email" value={user.email} />
          <DetailInfoItem label="Username" value={user.userName} />
        </Stack>

        <Stack flex={1} spacing={2} {...padding({ ph: 4 })}>
          <DetailInfoItem label="Phone #" value={user.phone} />

          <DetailInfoItem
            label="D.O.B"
            value={new Date(user.dob).toLocaleDateString()}
          />
        </Stack>
      </Stack>
    </Stack>
  );
};
