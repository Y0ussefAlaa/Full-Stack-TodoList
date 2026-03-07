import type { ILoginFormInputs, IRegisterFormInputs } from "../interfaces";

export const RegisterFormInputs: IRegisterFormInputs[] = [
  {
    label: "User Name",
    id: 1,
    name: "username",
    type: "text",
    validation: {
      required: "User Name is Required",
      minlength: 5,
    },
  },
  {
    label: "Email",
    id: 2,
    name: "email",
    type: "text",
    validation: {
      required: "Email is Required",
      pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    },
  },
  {
    label: "Password",
    id: 3,
    name: "password",
    type: "password",
    validation: {
      required: "Password is Required",
      minlength: 6,
    },
  },
];
export const LoginFormInputs: ILoginFormInputs[] = [
  {
    label: "Email",
    id: 2,
    name: "identifier",
    type: "text",
    validation: {
      required: "Email is Required",
      pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    },
  },
  {
    label: "Password",
    id: 3,
    name: "password",
    type: "password",
    validation: {
      required: "Password is Required",
      minlength: 6,
    },
  },
];
