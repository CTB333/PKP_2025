import { Stack, Typography } from "@mui/material";
import { IUser } from "../../../interfaces";
import { DetailTooltip } from "../../../components";

type PayoutHeaderProps = {
  user: IUser;
  amount: number;
  createdOn: Date;
  tooltip?: string;

  onClick?: () => void;
};

export const PayoutHeader = ({
  user,
  amount,
  createdOn,
  tooltip,
  onClick,
}: PayoutHeaderProps) => {
  return (
    <Stack spacing={2}>
      <Stack direction={"row"} spacing={1} alignItems={"center"}>
        {tooltip && <DetailTooltip tooltip={tooltip} />}
        <Typography fontWeight={"bold"} variant="h4">
          Payout to{" "}
          <Typography
            onClick={onClick}
            sx={{
              textDecoration: "underline",
              display: "inline",
              cursor: "pointer",
            }}
            fontWeight={"bold"}
            variant="h4"
            color="primary"
          >
            {user.userName}
          </Typography>
        </Typography>
      </Stack>
      <Stack>
        <Typography fontWeight={"bold"} variant="h3">
          ${amount.toFixed(2)}
        </Typography>
        <Typography color="textSecondary" variant="body1">
          Created on {createdOn.toLocaleDateString()}
        </Typography>
      </Stack>
    </Stack>
  );
};
