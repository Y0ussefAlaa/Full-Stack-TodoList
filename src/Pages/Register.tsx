import Input from "../components/Input";
import Button from "../components/Button";
import { Fragment, useState, type ChangeEvent, type SubmitEvent } from "react";
import { RegisterFormInputs } from "../data";
import type { IUserRegister } from "../interfaces";
import { validationUser } from "../validation";
import toast from "react-hot-toast";
import ErrorMessage from "../components/ErrorMessage";

const Register = () => {
  // ** STATES-----------------
  const [user, setUser] = useState<IUserRegister>({
    username: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({
    username: "",
    email: "",
    password: "",
  });
  // ** Handlers-----------------
  const onChangeHandler = (e: ChangeEvent<HTMLInputElement>) => {
    const { value, name } = e.target;
    setUser({ ...user, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const submitHandler = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errors = validationUser(user);
    setErrors(errors);
    const canSubmit =
      Object.values(errors).some((value) => value === "") &&
      Object.values(errors).every((value) => value === "");

    if (!canSubmit) {
      return;
    }
    toast("Register Success");
    localStorage.setItem("user", JSON.stringify(user));
  };

  // ** RENDERS-----------------
  const formInputs = RegisterFormInputs.map((input) => (
    <Fragment key={input.id}>
      <label htmlFor={input.name}>{input.label}</label>
      <div>
        <Input
          name={input.name}
          type={input.type}
          id={input.name}
          value={user[input.name] ?? ""}
          onChange={(e) => onChangeHandler(e)}
        />
        <ErrorMessage msg={errors[input.name]} />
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
        <h1 className="text-center font-bold text-4xl mb-7">Sign Up</h1>
        {formInputs}
        <Button className="bg-indigo-600 hover:bg-indigo-300 mt-4 text-xl">
          Sign Up
        </Button>
      </form>
    </div>
  );
};

export default Register;
