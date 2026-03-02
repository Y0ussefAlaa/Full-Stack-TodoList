import type { IUser } from "../interfaces";

export const validationUser = (user: IUser) => {
  const errors: IUser = {
    username: "",
    email: "",
    password: "",
  };

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!user.username.trim() || user.username.length < 6) {
    errors.username = "UserName must be more than 6 characters";
  }
  if (!user.email.trim() || !emailRegex.test(user.email)) {
    errors.email = "Not Valid Email";
  }
  if (!user.password.trim() || user.password.length < 6) {
    errors.password = "Password must be more than 6 characters";
  }

  return errors;
};
