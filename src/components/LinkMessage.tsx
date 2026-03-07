import { Link } from "react-router-dom";

interface IProps {
  msg?: string;
  linkMsg: string;
  linkPath: string;
}

const LinkMessage = ({ linkMsg, msg, linkPath }: IProps) => {
  return (
    <h1 className="font-bold text-center text-lg mt-3">
      {msg && msg}
      <Link to={linkPath} className="text-indigo-800 ms-1">
        {linkMsg}
      </Link>
    </h1>
  );
};

export default LinkMessage;
