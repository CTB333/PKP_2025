import { IUser } from "../../interfaces";
import { CardHeader, Avatar, IconButton, useTheme } from "@mui/material";
import { sxMaxLines, userInitials } from "../../utility";
import MoreVertIcon from "@mui/icons-material/MoreVert";

type UserCardHeaderProps = {
  user: IUser;
  subtitle?: string;
  onPress?: () => void;
};

export const UserCardHeader = ({
  user,
  subtitle,
  onPress,
}: UserCardHeaderProps) => {
  const theme = useTheme();
  return (
    <CardHeader
      avatar={
        <Avatar sx={{ bgcolor: theme.palette.primary.main }}>
          {userInitials(user)}
        </Avatar>
      }
      action={
        <IconButton onClick={onPress} aria-label="settings">
          <MoreVertIcon />
        </IconButton>
      }
      slotProps={{
        title: {
          className: "font-bold",
          variant: "h6",
          sx: {
            ...sxMaxLines(),
          },
        },
        action: { sx: { alignSelf: "center" } },
      }}
      title={user.userName}
      subheader={subtitle}
    />
  );
};
