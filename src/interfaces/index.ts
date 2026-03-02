export interface IUserRegister {
  username: string;
  email: string;
  password: string;
}
export interface IUserLogin {
  email: string;
  password: string;
}

export interface IRegisterFormInputs {
  id: number;
  label: string;
  name: keyof IUserRegister;
  type: string;
}

export interface ILoginFormInputs {
  id: number;
  label: string;
  name: keyof IUserLogin;
  type: string;
}
