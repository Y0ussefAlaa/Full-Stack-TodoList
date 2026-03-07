import Input from "../components/Input";
import Button from "../components/Button";
import { Fragment, useState } from "react";
import { LoginFormInputs } from "../data";
import toast from "react-hot-toast";
// import LinkMessage from "../components/LinkMessage";
import { Link } from "react-router-dom";
import ErrorMessage from "../components/ErrorMessage";
import { useForm, type SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { loginSchema } from "../validation";
import axiosInstance from "../config/axios.config";
import type { AxiosError } from "axios";
import type { IErrorMessage } from "../interfaces";

const Login = () => {
  type Inputs = {
    identifier: string;
    password: string;
  };

  // ** STATES-----------------

  const [isLoading, setIsLoading] = useState(false);

  // ** Handlers-----------------

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>({ resolver: yupResolver(loginSchema) });
  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    setIsLoading(true);
    try {
      const { status, data: resData } = await axiosInstance.post(
        "/auth/local",
        data,
      );
      // console.log(res);
      if (status === 200) {
        toast.success(
          "Login Success you will navigate to home after 2 seconds",
          {
            style: {
              background: "green",
              color: "white",
            },
          },
        );
        localStorage.setItem("loggedInUser", JSON.stringify(resData));

        setTimeout(() => {
          location.replace("/");
        }, 2000);
      }
    } catch (error) {
      const errorObj = error as AxiosError<IErrorMessage>;
      toast.error(`${errorObj.response?.data.error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  // ** RENDERS-----------------
  const formInputs = LoginFormInputs.map(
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
        <h1 className="text-center font-bold text-4xl mb-7">Login</h1>
        {formInputs}
        <Button
          className="bg-indigo-600 hover:bg-indigo-300 mt-4 text-xl"
          isLoading={isLoading}
        >
          {isLoading ? "Loading" : "Login"}
        </Button>
        <h1 className="font-bold text-center text-lg mt-3">
          <Link to="/register" className="text-indigo-800 ms-1">
            Register
          </Link>
        </h1>
      </form>
    </div>
  );
};

export default Login;
