import { useState, type ChangeEvent } from "react";
import Paginator from "../components/Paginator";
import TodoSkeleton from "../components/TodoSkeleton";
import useAuthQuery from "../hooks/useAuthQuery";
import type { ITodo } from "../interfaces";
import axiosInstance from "../config/axios.config";
import { faker } from "@faker-js/faker";
import Button from "../components/Button";

const Todos = () => {
  const strogeKey = "loggedInUser";
  const LoggedInUser = localStorage.getItem(strogeKey);
  const userData = LoggedInUser ? JSON.parse(LoggedInUser) : null;
  const [page, setPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);
  const [sortBy, setSortBy] = useState<string>("DESC");

  const { isLoading, error, data, isFetching } = useAuthQuery({
    queryKey: [`todos-page-${page}`, `${pageSize}`, `${sortBy}`],
    endpoint: `/todos?pagination[page]=${page}&pagination[pageSize]=${pageSize}&sort=createdAt:${sortBy}`,
    config: {
      headers: {
        Authorization: `Bearer ${userData.jwt}`,
      },
    },
  });

  if (isLoading)
    return (
      <div className="space-y-3 mt-7">
        {Array.from({ length: 3 }, (_, idx) => (
          <TodoSkeleton key={idx} />
        ))}
      </div>
    );

  if (error) return "An error has occurred: " + error.message;

  // HANDLERS==============================
  const onGenerateTodos = async () => {
    for (let i = 0; i < 100; i++) {
      try {
        const { data } = await axiosInstance.post(
          `/todos`,
          {
            data: {
              title: faker.word.words(5),
              description: faker.lorem.paragraph({ min: 1, max: 3 }),
              user: [userData.user.id],
            },
          },
          {
            headers: {
              Authorization: `Bearer ${userData.jwt}`,
            },
          },
        );
        console.log(data);
      } catch (error) {
        console.log(error);
      }
    }
  };

  const onChangePageSize = (e: ChangeEvent<HTMLSelectElement>) => {
    setPageSize(+e.target.value);
  };

  const onChangeSortBy = (e: ChangeEvent<HTMLSelectElement>) => {
    setSortBy(e.target.value);
  };

  const onClickNext = () => {
    setPage((prev) => prev + 1);
  };
  const onClickPrev = () => {
    setPage((prev) => prev - 1);
  };

  return (
    <div className="container mx-auto px-5 space-y-5 my-5">
      <div className="flex items-center justify-between space-x-2">
        <Button
          onClick={onGenerateTodos}
          className="bg-indigo-600 hover:bg-indigo-700 px-3 "
          width="w-fit"
        >
          Generate Todos
        </Button>
        <div className="flex items-center justify-between space-x-2 text-md">
          <select
            className="border-2 border-indigo-600 rounded-md p-2"
            value={sortBy}
            onChange={onChangeSortBy}
          >
            <option disabled>Sort by</option>
            <option value="ASC">Oldest</option>
            <option value="DESC">Latest</option>
          </select>
          <select
            className="border-2 border-indigo-600 rounded-md p-2"
            value={pageSize}
            onChange={onChangePageSize}
          >
            <option disabled>Page Size</option>
            <option value={10}>10</option>
            <option value={50}>50</option>
            <option value={100}>100</option>
          </select>
        </div>
      </div>
      <div>
        {data.data.length ? (
          data.data.map((todo: ITodo) => (
            <div
              key={todo.id}
              className="flex justify-between px-3 py-1.5 max-w-3xl my-5 mx-auto bg-white hover:bg-gray-300 rounded h-15"
            >
              <div className="flex items-center justify-center">
                <h3 className="m-0 font-medium">{`${todo.id} - ${todo.title}`}</h3>
              </div>
            </div>
          ))
        ) : (
          <h1>There is no Todo</h1>
        )}
      </div>
      <div>
        <Paginator
          page={page}
          pageCount={data.meta.pagination.pageCount}
          total={data.meta.pagination.total}
          isLoading={isLoading || isFetching}
          onClickNext={onClickNext}
          onClickPrev={onClickPrev}
        />
      </div>
    </div>
  );
};

export default Todos;
