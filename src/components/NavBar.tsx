import { NavLink } from "react-router-dom";
import Button from "./Button";
import toast from "react-hot-toast";

const strogeKey = "loggedInUser";
const LoggedInUser = localStorage.getItem(strogeKey);
const userData = LoggedInUser ? JSON.parse(LoggedInUser) : null;
console.log(userData);

const onLogOut = () => {
  localStorage.removeItem(strogeKey);
  toast("You will navigate to login after 2 seconds", {
    duration: 1500,
    style: {
      background: "gray",
      color: "white",
    },
  });
  location.replace("/");
};

const NavBar = () => {
  return (
    <div className="container mx-auto px-4">
      <div
        className="max-w-3xl mx-auto mt-10 flex items-center justify-between 
  bg-slate-800 text-white px-4 md:px-6 py-3 rounded-xl shadow-md"
      >
        {/* Logo / Title */}
        <h1 className="text-lg md:text-xl font-medium tracking-wide">
          <NavLink to="/">My Todos</NavLink>
        </h1>

        {/* User Section */}
        <div className="flex items-center gap-4">
          <NavLink to="/todolist">My Todos</NavLink>
          <NavLink to="/profile">My Profile</NavLink>

          <Button
            className="bg-red-500 hover:bg-red-600 transition duration-300 px-4 py-1 rounded-md font-medium"
            width="w-fit"
            onClick={onLogOut}
          >
            Logout
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NavBar;
