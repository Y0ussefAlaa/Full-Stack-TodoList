import type { ILoginFormInputs, IRegisterFormInputs } from "../interfaces";

export const RegisterFormInputs: IRegisterFormInputs[] = [
  {
    label: "User Name",
    id: 1,
    name: "username",
    type: "text",
  },
  {
    label: "Email",
    id: 2,
    name: "email",
    type: "text",
  },
  {
    label: "Password",
    id: 3,
    name: "password",
    type: "password",
  },
];
export const LoginFormInputs: ILoginFormInputs[] = [
  {
    label: "Email",
    id: 2,
    name: "email",
    type: "text",
  },
  {
    label: "Password",
    id: 3,
    name: "password",
    type: "password",
  },
];
