import { Button, Stack, TextField, useTheme } from "@mui/material";
import { ReactNode } from "react";
import { COMMON_PROPS } from "../../constants";
import SearchIcon from "@mui/icons-material/Search";
import { padding } from "../../utility";
import { DetailTooltip } from "../details";

export enum Side {
  Left = "Left",
  Right = "Right",
  Middle = "Middle",
}

type TextInput = {
  text: string;
  label?: string;
  setText?: (val: string) => void;
};

type DropDownInput = {
  value: string;
  onValueChange?: (val: string) => void;
  options: { value: string; text: string }[];
};

type SearchButtom = {
  side?: Side;
  onPress?: () => void;
};

type IconButtonProps = {
  icon: ReactNode;
  side: Side;
  place: number;
  tooltip?: string;
  active?: boolean;

  onPress?: () => void;
};

export type FilterResultsHeaderProps = {
  searchBar?: TextInput;
  searchButton?: SearchButtom;
  iconButtons?: (IconButtonProps | undefined)[];
};

type SearchButtonProps = {
  onPress?: () => void;
  hidden?: boolean;
};

const SearchButton = ({ onPress, hidden }: SearchButtonProps) => (
  <Button
    onClick={onPress}
    sx={{ height: "100%", opacity: hidden ? 0 : 1 }}
    variant="contained"
  >
    <SearchIcon />
  </Button>
);

const IconButton = ({ button }: { button: IconButtonProps }) => {
  const theme = useTheme();

  return (
    <Button
      sx={
        button.active
          ? {
              height: "100%",
            }
          : {
              borderColor: theme.palette.text.primary,
              color: theme.palette.text.secondary,
              height: "100%",
            }
      }
      color={button.active ? "primary" : undefined}
      variant={button.active ? "contained" : "outlined"}
      onClick={button.onPress}
    >
      {button.icon}
    </Button>
  );
};

export const FilterResultsHeader = ({
  iconButtons = [],
  searchBar,
  searchButton = { side: Side.Middle },
}: FilterResultsHeaderProps) => {
  const rightIcons = (
    iconButtons.filter(
      (button) => button && button.side === Side.Right
    ) as IconButtonProps[]
  ).sort((a, b) => a.place - b.place);
  const leftIcons = (
    iconButtons.filter(
      (button) => button && button.side === Side.Left
    ) as IconButtonProps[]
  ).sort((a, b) => a.place - b.place);

  return (
    <Stack direction={"row"} {...padding({ ph: 4 })}>
      <Stack flex={0.75} spacing={2} direction={"row"}>
        {searchButton.side === Side.Left && (
          <SearchButton onPress={searchButton.onPress} />
        )}

        {leftIcons.map((button) =>
          button.tooltip ? (
            <DetailTooltip tooltip={button.tooltip}>
              <IconButton button={button} />
            </DetailTooltip>
          ) : (
            <IconButton button={button} />
          )
        )}
      </Stack>
      <Stack direction={"row"} flexGrow={1} {...COMMON_PROPS.stack.center}>
        {searchBar && (
          <TextField
            sx={{ width: "25vw" }}
            variant="outlined"
            label={searchBar.label ?? "Search..."}
            value={searchBar.text}
            onChange={({ target: { value } }) =>
              searchBar.setText && searchBar.setText(value)
            }
          />
        )}
        {searchButton.side === Side.Middle && (
          <SearchButton onPress={searchButton.onPress} />
        )}
      </Stack>
      <Stack flex={0.75} spacing={2} direction={"row-reverse"}>
        {searchButton.side === Side.Right && (
          <SearchButton onPress={searchButton.onPress} />
        )}

        {rightIcons.map((button) =>
          button.tooltip ? (
            <DetailTooltip tooltip={button.tooltip}>
              <IconButton button={button} />
            </DetailTooltip>
          ) : (
            <IconButton button={button} />
          )
        )}
      </Stack>
    </Stack>
  );
};
