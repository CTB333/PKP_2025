import React from "react";
import { IAdmin } from "../../interfaces";
import { BasicCardContainer } from "./";
import { Avatar, CardHeader, useTheme } from "@mui/material";
import { AdminPanelSettings } from "@mui/icons-material";

type AdminCardProps = {
  admin: IAdmin;
  subtitle?: string;
  onPress?: () => void;
};

export const AdminCard = ({ admin, subtitle, onPress }: AdminCardProps) => {
  const theme = useTheme();

  return (
    <BasicCardContainer onPress={onPress}>
      <CardHeader
        avatar={
          <Avatar sx={{ bgcolor: theme.palette.primary.main }}>
            <AdminPanelSettings />
          </Avatar>
        }
        slotProps={{ title: { className: "font-bold", variant: "h6" } }}
        title={admin.userName}
        subheader={subtitle}
      />
    </BasicCardContainer>
  );
};
