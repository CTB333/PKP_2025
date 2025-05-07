import { Stack } from "@mui/material";
import { createContext, PropsWithChildren, useContext, useState } from "react";
import { useApi, useLoadingError, useShowErrorSnackBar } from "../../hooks";

type GetInvolvedForm = {
  name: string;
  email: string;
  idea: string;
  sendEmail: boolean;
};

type SetGetInvolvedForm = {
  setName: (value: string) => void;
  setEmail: (value: string) => void;
  setIdea: (value: string) => void;
  toggleSendEmail: () => void;
};

type HomeProviderContext = {
  loading: boolean;
  error: string;

  form: GetInvolvedForm;
  setForm: SetGetInvolvedForm;

  submit: (onSuccess: () => void) => void;
};

const Context = createContext<HomeProviderContext>({
  loading: false,
  error: "",
  form: {
    name: "",
    email: "",
    idea: "",
    sendEmail: true,
  },
  setForm: {
    setName: (value) => {},
    setEmail: (value) => {},
    setIdea: (value) => {},
    toggleSendEmail: () => {},
  },

  submit: (onSuccess: () => void) => {},
});

export const useHomeContext = () => useContext(Context);

type HomeProviderProps = PropsWithChildren<{}>;

export const HomeProvider = ({ children }: HomeProviderProps) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [idea, setIdea] = useState("");
  const [sendEmail, setSendEmail] = useState(true);

  const [loadingState, errorState] = useLoadingError();

  const toggleSendEmail = () => setSendEmail((prev) => !prev);

  const { postGetInvolved } = useApi();
  useShowErrorSnackBar(errorState);

  const reset = () => {
    setName("");
    setEmail("");
    setIdea("");
    setSendEmail(false);
  };

  const isValid = () => {
    if (name.length === 0) return errorState.setErr(`Missing name`);
    if (email.length === 0) return errorState.setErr(`Missing email`);
    if (idea.length === 0)
      return errorState.setErr(`Missing ideas for the future`);

    errorState.clear();
    return true;
  };

  const submit = (onSuccess: () => void) => {
    if (!isValid()) return;

    const data = {
      name,
      email,
      idea,
      sendEmail,
    };

    loadingState.startLoad();

    postGetInvolved(data, (response) => {
      loadingState.endLoad();

      if (response.err) {
        errorState.setErr(response.err ?? "Internal service error");
        return;
      }

      reset();
      onSuccess();
    });

    // setTimeout(() => {
    //   loadingState.endLoad();
    //   onSuccess();
    // }, 2000);
  };

  return (
    <Context.Provider
      value={{
        loading: loadingState.loading,
        error: errorState.err,

        form: {
          name,
          email,
          idea,
          sendEmail,
        },
        setForm: {
          setName,
          setEmail,
          setIdea,
          toggleSendEmail,
        },

        submit,
      }}
    >
      <Stack flex={1} sx={{ width: "100%", height: "100%" }}>
        {children}
      </Stack>
    </Context.Provider>
  );
};
