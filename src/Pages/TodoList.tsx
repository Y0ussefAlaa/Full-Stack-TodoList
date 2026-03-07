import Todo from "../components/Todo";
import axiosInstance from "../config/axios.config";
import { useQuery } from "@tanstack/react-query";
import useAuthQuery from "../hooks/useAuthQuery";

const TodoList = () => {
  const strogeKey = "loggedInUser";
  const LoggedInUser = localStorage.getItem(strogeKey);
  const userData = LoggedInUser ? JSON.parse(LoggedInUser) : null;

  const { isLoading, error, data } = useAuthQuery({
    queryKey: ["todos"],
    endpoint: "/users/me?populate=*",
    config: {
      headers: {
        Authorization: `Bearer ${userData.jwt}`,
      },
    },
  });

  if (isLoading) return <h1>Loading</h1>;

  if (error) return "An error has occurred: " + error.message;

  return (
    <>
      <div className="container mx-auto p-5 space-y-3 mt-7">
        {data.todos.length ? (
          data.todos.map((todo: { id: number; title: string }) => (
            <Todo key={todo.id} id={todo.id} title={todo.title} />
          ))
        ) : (
          <h1>There is no Todo</h1>
        )}
      </div>
    </>
  );
};

export default TodoList;
