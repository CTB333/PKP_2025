import { useEffect } from "react";
import { ShowSnackBarProps, useSnackBarContext } from "../../providers";
import { toString } from "../../utility";
import { ErrorState } from ".";

export const useShowErrorSnackBar = (
  errState: ErrorState,
  snackBarProps: Omit<ShowSnackBarProps, "text"> = {}
) => {
  const { showErrorSnackBar } = useSnackBarContext();

  useEffect(() => {
    if (errState.err.length !== 0)
      showErrorSnackBar({
        text: errState.err,
        ...snackBarProps,
      });
  }, [errState.errChange, toString(snackBarProps)]);
};
