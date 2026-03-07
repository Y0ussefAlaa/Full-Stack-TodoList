import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";

interface IProps {
  isLogedIn: boolean;
  children: ReactNode;
  redirectPath: string;
}

const ProtectedRoute = ({ isLogedIn, children, redirectPath }: IProps) => {
  if (!isLogedIn) return <Navigate to={redirectPath} />;
  return children;
};

export default ProtectedRoute;
