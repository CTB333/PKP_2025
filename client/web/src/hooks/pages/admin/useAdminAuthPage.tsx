import { useState } from "react";
import {
  useLoadingError,
  useSessionStorage,
  useShowErrorSnackBar,
} from "../../utils";
import { useApi } from "../../api";
import { useAdminStore } from "../../../stores";
import { useNavigate } from "react-router";

export const useAdminAuthPage = () => {
  const setAdmin = useAdminStore((state) => state.setAdmin);
  const navigate = useNavigate();
  // useAdminRefresh();

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [_, setAdminId] = useSessionStorage("adminId");

  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");

  const [loadingState, errorState] = useLoadingError();
  useShowErrorSnackBar(errorState);

  const { postAdminAuth } = useApi();

  const isValid = () => {
    if (userName.length === 0) return errorState.setErr(`Missing username`);
    if (password.length === 0) return errorState.setErr(`Missing password`);

    errorState.clear();
    return true;
  };

  const submit = () => {
    if (!isValid()) return;

    loadingState.startLoad();

    postAdminAuth({ userName, password }, (response) => {
      loadingState.endLoad();

      if (response.err || !response.data)
        return errorState.setErr(response.err ?? "Internal service error");

      setAdminId(response.data.admin.adminId);
      setAdmin(response.data.admin);
      navigate("/admin");
    });
  };

  return {
    userName,
    password,
    loading: loadingState.loading,

    setUserName,
    setPassword,
    submit,
  };
};
