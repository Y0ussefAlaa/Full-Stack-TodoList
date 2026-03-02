import type { InputHTMLAttributes } from "react";

type Props = InputHTMLAttributes<HTMLInputElement>;

const Input = ({ ...rest }: Props) => {
  return (
    <input
      className="border border-gray-300 shadow-md focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 rounded-md p-2 text-md w-full"
      {...rest}
    />
  );
};

export default Input;
