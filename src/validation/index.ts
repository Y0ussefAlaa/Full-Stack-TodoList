// import type { IUserRegister } from "../interfaces";
import * as yup from "yup";

// export const validationUser = (user: IUserRegister) => {
//   const errors: IUserRegister = {
//     username: "",
//     email: "",
//     password: "",
//   };

//   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//   if (!user.username.trim() || user.username.length < 6) {
//     errors.username = "UserName must be more than 6 characters";
//   }
//   if (!user.email.trim() || !emailRegex.test(user.email)) {
//     errors.email = "Not Valid Email";
//   }
//   if (!user.password.trim() || user.password.length < 6) {
//     errors.password = "Password must be more than 6 characters";
//   }

//   return errors;
// };

export const registerSchema = yup
  .object({
    username: yup
      .string()
      .required("User Name is required")
      .min(5, "UserName must be more than 5 characters"),
    email: yup
      .string()
      .required("User Name is required")
      .matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Not Valid Email"),
    password: yup
      .string()
      .required("Password is required")
      .min(5, "Password must be more than 5 characters"),
  })
  .required();
export const loginSchema = yup
  .object({
    identifier: yup
      .string()
      .required("User Name is required")
      .matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Not Valid Email"),
    password: yup
      .string()
      .required("Password is required")
      .min(5, "Password must be more than 5 characters"),
  })
  .required();
