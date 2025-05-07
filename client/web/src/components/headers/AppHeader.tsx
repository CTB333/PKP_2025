import { Toolbar, Stack, Typography, useTheme } from "@mui/material";

type AppHeaderProps = {
  hidden?: boolean;
};

export const AppHeader = ({ hidden }: AppHeaderProps) => {
  const theme = useTheme();
  return (
    <Toolbar sx={{ bgcolor: theme.palette.primary.main }}>
      <Stack
        direction={"column"}
        alignItems={"center"}
        justifyContent={"space-between"}
      >
        <Stack>
          <Typography
            sx={{ opacity: hidden ? 0 : 1 }}
            className="font-bold"
            variant="h4"
          >
            Pokopala
          </Typography>
        </Stack>
        <Stack></Stack>
      </Stack>
    </Toolbar>
  );
};
