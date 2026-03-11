import {
  createBrowserRouter,
  createRoutesFromChildren,
  Route,
} from "react-router-dom";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import TodoList from "../Pages/TodoList";
import ProtectedRoute from "../components/ProtectedRoute";
import Layout from "../components/Layouts/Layout";
import ErrorHandler from "../components/error/ErrorHandler";
import Todos from "../Pages/Todos";

const LoggedInUser = localStorage.getItem("loggedInUser");
const userData = LoggedInUser ? JSON.parse(LoggedInUser) : null;

const router = createBrowserRouter(
  createRoutesFromChildren(
    <>
      <Route path="/" element={<Layout />} errorElement={<ErrorHandler />}>
        <Route
          index
          element={
            <ProtectedRoute isLogedIn={userData?.jwt} redirectPath="/login">
              <TodoList />
            </ProtectedRoute>
          }
        />
        <Route
          path="/todolist"
          element={
            <ProtectedRoute isLogedIn={userData?.jwt} redirectPath="/login">
              <Todos />
            </ProtectedRoute>
          }
        />
        <Route
          path="profile"
          element={
            <ProtectedRoute isLogedIn={userData?.jwt} redirectPath="/login">
              <h2>My Profile</h2>
            </ProtectedRoute>
          }
        />
      </Route>
      <Route path="/">
        <Route
          path="login"
          element={
            <ProtectedRoute isLogedIn={!userData?.jwt} redirectPath="/login">
              <Login />
            </ProtectedRoute>
          }
        />
        <Route
          path="register"
          element={
            <ProtectedRoute isLogedIn={!userData?.jwt} redirectPath="/login">
              <Register />
            </ProtectedRoute>
          }
        />
      </Route>
      {/* <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="/">
        <Route index element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="todos"
          element={
            <ProtectedRoute isLogedIn={true} redirectPath="/">
              <TodoList />
            </ProtectedRoute>
          }
        />
      </Route> */}
      {/* <Route
          path="todos"
          element={
            <ProtectedRoute isLogedIn={true} redirectPath="/">
              <TodoList />
            </ProtectedRoute>
          }
        /> */}
      {/* </Route> */}
    </>,
  ),
);

export default router;
