export interface IUserRegister {
  username: string;
  email: string;
  password: string;
}
export interface IUserLogin {
  identifier: string;
  password: string;
}

export interface IRegisterFormInputs {
  id: number;
  label: string;
  name: keyof IUserRegister;
  type: string;
  validation: {
    required?: string;
    minlength?: number;
    pattern?: RegExp;
  };
}

export interface ILoginFormInputs {
  id: number;
  label: string;
  name: keyof IUserLogin;
  type: string;
  validation: {
    required?: string;
    minlength?: number;
    pattern?: RegExp;
  };
}

export interface IErrorMessage {
  error: {
    details?: {
      error: {
        message: string;
      }[];
    };
    message: string;
  };
}

export interface ITodo {
  id: number;
  documentId: string;
  title: string;
  description: string;
}
