import Input from "../components/Input";
import Button from "../components/Button";
import { Fragment, useState, type ChangeEvent, type SubmitEvent } from "react";
import { LoginFormInputs } from "../data";
import toast from "react-hot-toast";
import type { IUserLogin } from "../interfaces";

const Login = () => {
  // ** STATES-----------------
  const [user, setUser] = useState<IUserLogin>({
    email: "",
    password: "",
  });
  // ** Handlers-----------------
  const onChangeHandler = (e: ChangeEvent<HTMLInputElement>) => {
    const { value, name } = e.target;
    setUser({ ...user, [name]: value });
  };

  const submitHandler = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const localData = localStorage.getItem("user");
    const userData = localData ? JSON.parse(localData) : null;

    const canLogin =
      user.email === userData.email && user.password === userData.password
        ? true
        : false;

    if (canLogin)
      toast("Login Success", {
        style: {
          color: "white",
          padding: "16px",
          background: "green",
        },
      });
    else
      toast("Email or Password Wrong", {
        style: {
          color: "white",
          padding: "16px",
          background: "red",
        },
      });
  };

  // ** RENDERS-----------------
  const formInputs = LoginFormInputs.map((input) => (
    <Fragment key={input.id}>
      <label htmlFor={input.name}>{input.label}</label>
      <div>
        <Input
          name={input.name}
          type={input.type}
          id={input.name}
          value={user[input.name]} // ** To do
          onChange={(e) => onChangeHandler(e)}
        />
      </div>
    </Fragment>
  ));
  return (
    <div
      className="parent w-screen flex justify-center items-center"
      style={{ height: "100vh", background: "#123" }}
    >
      <form
        className="flex flex-col align-middle justify-center bg-white h-auto space-y-2 rounded-xl p-5 w-100"
        onSubmit={submitHandler}
      >
        <h1 className="text-center font-bold text-4xl mb-7">Login</h1>
        {formInputs}
        <Button className="bg-indigo-600 hover:bg-indigo-300 mt-4 text-xl">
          Login
        </Button>
      </form>
    </div>
  );
};

export default Login;
