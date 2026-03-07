import Input from "../components/Input";
import Button from "../components/Button";
import { Fragment, useState } from "react";
import { RegisterFormInputs } from "../data";
import toast from "react-hot-toast";
import ErrorMessage from "../components/ErrorMessage";
import { useForm, type SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { registerSchema } from "../validation";
import axiosInstance from "../config/axios.config";
import type { AxiosError } from "axios";
import LinkMessage from "./../components/LinkMessage";
import type { IErrorMessage } from "../interfaces";

type Inputs = {
  username: string;
  email: string;
  password: string;
};

const Register = () => {
  // ** STATES-----------------
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>({ resolver: yupResolver(registerSchema) });
  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    setIsLoading(true);
    try {
      const { status } = await axiosInstance.post("/auth/local/register", data);
      // console.log(res);
      if (status === 200)
        toast("Register Success", {
          style: {
            background: "green",
            color: "white",
          },
        });
    } catch (error) {
      const errorObj = error as AxiosError<IErrorMessage>;
      toast.error(`${errorObj.response?.data.error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  // ** RENDERS-----------------
  const formInputs = RegisterFormInputs.map(
    ({ id, name, label, validation, type }) => (
      <Fragment key={id}>
        <label htmlFor={name}>{label}</label>
        <div>
          <Input
            {...register(name, validation)}
            type={type}
            id={name}
            // value={user[input.name] ?? ""}
            // onChange={(e) => onChangeHandler(e)}
          />
          {errors[name as keyof Inputs] && (
            <ErrorMessage msg={errors[name as keyof Inputs]?.message} />
          )}
        </div>
      </Fragment>
    ),
  );
  return (
    <div
      className="parent w-screen flex justify-center items-center"
      style={{ height: "100vh", background: "#123" }}
    >
      <form
        className="flex flex-col align-middle justify-center bg-white h-auto space-y-2 rounded-xl p-5 w-100"
        onSubmit={handleSubmit(onSubmit)}
      >
        <h1 className="text-center font-bold text-4xl mb-7">Sign Up</h1>
        {formInputs}
        <Button
          className="bg-indigo-600 hover:bg-indigo-300 mt-4 text-xl"
          isLoading={isLoading}
        >
          {isLoading ? "Loading" : "Sign Up"}
        </Button>
        <LinkMessage linkMsg="Login" msg="Have account" linkPath="/login" />
      </form>
    </div>
  );
};

export default Register;
