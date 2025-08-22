import { Toolbar, Stack, Typography, useTheme } from "@mui/material";
import clsx from "clsx";
import { useHomeStepStore } from "../../stores";
import Logo from "../assets/Logo";
import { padding } from "../../utility";
import { useLocation, useNavigate } from "react-router";
import { useCallback } from "react";

type AppHeaderProps = {
  hidden?: boolean;
};

export const AppHeader = ({ hidden }: AppHeaderProps) => {
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const { step, setStep } = useHomeStepStore();

  const isHomeActive = location.pathname.includes("/home");

  const toHomePage = (newStep: number) => (
    setStep(newStep), !isHomeActive && navigate("/home")
  );

  const isEnabled = useCallback(
    (activeStep: number) => isHomeActive && activeStep === step,
    [step, isHomeActive]
  );

  return (
    <Toolbar sx={{ bgcolor: theme.palette.primary.main }}>
      <Stack
        width={"100%"}
        direction={"row"}
        alignItems={"center"}
        justifyContent={"space-between"}
        {...padding({ pv: 2 })}
      >
        <Stack
          className="cursor-pointer"
          onClick={() => toHomePage(0)}
          direction={"row"}
          alignItems={"center"}
          spacing={2}
        >
          {!hidden && <Logo />}
          <Typography
            sx={{ opacity: hidden ? 0 : 1 }}
            className="font-bold"
            variant="h4"
          >
            Pokopala
          </Typography>
        </Stack>
        <Stack display={"none"} direction={"row"} spacing={2}>
          <Typography
            onClick={() => toHomePage(0)}
            className={clsx("cursor-pointer", isEnabled(0) && "font-bold")}
            variant={isEnabled(0) ? "h5" : "h6"}
          >
            Home
          </Typography>
          <Typography
            onClick={() => toHomePage(1)}
            className={clsx("cursor-pointer", isEnabled(1) && "font-bold")}
            variant={isEnabled(1) ? "h5" : "h6"}
          >
            About
          </Typography>
          <Typography
            onClick={() => toHomePage(2)}
            className={clsx("cursor-pointer", isEnabled(2) && "font-bold")}
            variant={isEnabled(2) ? "h5" : "h6"}
          >
            Join our Journey
          </Typography>
        </Stack>
      </Stack>
    </Toolbar>
  );
};
