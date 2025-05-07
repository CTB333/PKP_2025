import React, {
  createContext,
  PropsWithChildren,
  useContext,
  useEffect,
  useState,
} from "react";
import { useIsOpen } from "../../hooks";
import {
  Alert,
  AlertProps,
  Slide,
  Snackbar,
  SnackbarOrigin,
  Typography,
} from "@mui/material";
import { toString } from "../../utility";

export type ShowSnackBarProps = {
  text: string;
  severity?: AlertProps["severity"];
  duration?: number;
  position?: SnackbarOrigin;
};

type SnackbarMessage = {
  message: string;
  key: number;
};

type SnackBarProviderContext = {
  showErrorSnackBar: (props: ShowSnackBarProps) => void;
};

const Context = createContext<SnackBarProviderContext>({
  showErrorSnackBar: (props) => {},
});

export const useSnackBarContext = () => useContext(Context);

export const SnackBarProvider = ({ children }: PropsWithChildren<{}>) => {
  const [queue, setQueue] = useState<string[]>([]);
  const [messageInfo, setMessageInfo] = useState<SnackbarMessage | undefined>(
    undefined
  );

  const [severity, setSeverity] = useState<AlertProps["severity"]>("error");
  const [duration, setDuration] = useState(1000);
  const [position, setPosition] = useState<SnackbarOrigin>({
    vertical: "bottom",
    horizontal: "center",
  });

  const [show, setShow] = useIsOpen(false);

  useEffect(() => {
    if (queue.length > 0 && !messageInfo) {
      setMessageInfo({ message: queue[0], key: new Date().getTime() });
      setQueue((prev) => prev.slice(1));
      setShow.open();
    } else if (queue.length && messageInfo && show) {
      setShow.close();
    }
  }, [toString(queue), toString(messageInfo), show]);

  const showErrorSnackBar = ({
    text,
    duration = 1000,
    position = {
      vertical: "bottom",
      horizontal: "center",
    },
    severity = "error",
  }: ShowSnackBarProps) => {
    setQueue((prev) => [...prev, text]);
    setDuration(duration);
    setPosition(position);
    setSeverity(severity);
  };

  const onClose = () => {
    setShow.close();
  };

  const onTransitionEnd = () => {
    setMessageInfo(undefined);
  };

  return (
    <Context.Provider
      value={{
        showErrorSnackBar,
      }}
    >
      {children}
      <Snackbar
        key={messageInfo ? messageInfo.key : undefined}
        anchorOrigin={position}
        open={show}
        autoHideDuration={duration}
        onClose={onClose}
        TransitionProps={{ onExited: onTransitionEnd }}
        TransitionComponent={Slide}
      >
        <Alert
          classes={{ icon: "items-center justify-center" }}
          sx={{ maxWidth: "30vw" }}
          variant="filled"
          severity={severity}
        >
          <Typography className="font-normal" variant="h6">
            {messageInfo?.message}
          </Typography>
        </Alert>
      </Snackbar>
    </Context.Provider>
  );
};
