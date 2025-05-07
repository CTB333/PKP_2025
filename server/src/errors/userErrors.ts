const signUpError = (err?: string) => {
  if (err && err?.includes("E11000")) {
    if (err.includes("userName")) return "This username is taken";

    return "The email given is allready registered";
  }

  return err;
};

const loginError = (err?: string) => {
  return err;
};

const UserErrors = {
  signUpError,
  loginError,
};

export default UserErrors;
