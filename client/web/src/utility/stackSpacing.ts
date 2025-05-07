import { StackProps } from "@mui/material";

type PaddingProps = {
  pv?: number;
  ph?: number;
};

type MarginProps = {
  mv?: number;
  mh?: number;
};

export const padding = ({ pv, ph }: PaddingProps = {}): StackProps => {
  if (pv)
    return {
      pt: pv,
      pb: pv,
    };
  if (ph)
    return {
      pl: ph,
      pr: ph,
    };

  return {};
};

export const margin = ({ mh, mv }: MarginProps = {}): StackProps => {
  if (mv)
    return {
      mt: mv,
      mb: mv,
    };
  if (mh)
    return {
      ml: mh,
      mr: mh,
    };

  return {};
};
