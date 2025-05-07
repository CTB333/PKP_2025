import { Button, Container, Stack, TextField, Typography } from "@mui/material";
import { useAdminAuthPage } from "../../../hooks";
import { LoadingModal } from "../../../components";

export const AuthPage = () => {
  const { userName, password, loading, setUserName, setPassword, submit } =
    useAdminAuthPage();

  return (
    <Stack flex={1} alignItems={"center"} justifyContent={"center"}>
      <Container sx={{ height: "70vh" }} maxWidth={"lg"}>
        <Stack spacing={2} width={"100%"} alignItems={"center"}>
          <Typography className="font-bold" variant="h4">
            Login
          </Typography>
          <Stack spacing={2} justifyContent={"center"} width={"50%"}>
            <TextField
              value={userName}
              onChange={({ target: { value } }) => setUserName(value)}
              label="Username"
            />
            <TextField
              value={password}
              onChange={({ target: { value } }) => setPassword(value)}
              label="Password"
              type="password"
            />
          </Stack>
          <Button onClick={submit} variant="contained">
            <Typography variant="h5">Sign In</Typography>
          </Button>
        </Stack>
      </Container>

      <LoadingModal isOpen={loading} />
    </Stack>
  );
};
