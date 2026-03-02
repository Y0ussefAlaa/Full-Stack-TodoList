import type { ButtonHTMLAttributes, ReactNode } from "react";

interface IProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  className: string;
  width?: "w-full" | "w-fit";
  children: ReactNode;
}

const Button = ({ className, children, width = "w-full", ...rest }: IProps) => {
  return (
    <button
      className={` ${className} ${width} p-2 rounded-md cursor-pointer`}
      {...rest}
    >
      {children}
    </button>
  );
};

export default Button;
