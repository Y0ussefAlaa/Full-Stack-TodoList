import Button from "../components/Button";
import Input from "../components/Input";
import Modal from "../components/Modal";
import Textarea from "../components/TextArea";
import Todo from "../components/Todo";
import useAuthQuery from "../hooks/useAuthQuery";
import { useState, type ChangeEvent, type SubmitEvent } from "react";
import type { ITodo } from "../interfaces";
import axiosInstance from "../config/axios.config";
import toast from "react-hot-toast";
import TodoSkeleton from "../components/TodoSkeleton";
import { faker } from "@faker-js/faker";

const TodoList = () => {
  // STATES==========================
  const [queryVersion, setQueryVersion] = useState(1);
  const [isEditModalOpen, setIsOpenEditModal] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isNewTodoModalOpen, setIsNewTodoModalOpen] = useState(false);
  const [todoToEdit, setTodoToEdit] = useState<ITodo>({
    id: 0,
    documentId: "",
    title: "",
    description: "",
  });
  const [todoToAdd, setTodoToAdd] = useState({
    title: "",
    description: "",
  });

  const [isUpdating, setIsUpdating] = useState(false);

  // HANDLERS=========================

  const onCloseEditModal = () => {
    setTodoToEdit({
      id: 0,
      documentId: "",
      title: "",
      description: "",
    });
    setIsOpenEditModal(false);
  };
  const onCloseDeleteModal = () => {
    setTodoToEdit({
      id: 0,
      documentId: "",
      title: "",
      description: "",
    });
    setIsDeleteModalOpen(false);
  };
  const onCloseNewTodoModal = () => {
    setTodoToAdd({
      title: "",
      description: "",
    });
    setIsNewTodoModalOpen(false);
  };

  const onOpenEditModal = (todo: ITodo) => {
    setTodoToEdit(todo);
    setIsOpenEditModal(true);
  };
  const onOpenDeleteModal = (todo: ITodo) => {
    setTodoToEdit(todo);
    setIsDeleteModalOpen(true);
  };
  const onOpenNewTodoModal = () => {
    setIsNewTodoModalOpen(true);
  };

  const onChangeHandler = (
    e: ChangeEvent<HTMLInputElement> | ChangeEvent<HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setTodoToEdit({ ...todoToEdit, [name]: value });
  };
  const onChangeAddHandler = (
    e: ChangeEvent<HTMLInputElement> | ChangeEvent<HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setTodoToAdd({ ...todoToAdd, [name]: value });
  };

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

  const onSubmitEdit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(todoToEdit);

    const { title, description } = todoToEdit;

    setIsUpdating(true);

    try {
      const { status } = await axiosInstance.put(
        `/todos/${todoToEdit.documentId}`,
        {
          data: {
            title,
            description,
          },
        },
        {
          headers: {
            Authorization: `Bearer ${userData.jwt}`,
          },
        },
      );

      if (status === 200) {
        toast.success("Success Edit Todo");
        setQueryVersion((prev) => prev + 1);
        onCloseEditModal();
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsUpdating(false);
    }
  };
  const onSubmitAdd = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(todoToAdd);

    const { title, description } = todoToAdd;

    setIsUpdating(true);

    try {
      const { status } = await axiosInstance.post(
        `/todos`,
        {
          data: {
            title,
            description,
            user: [userData.user.id],
          },
        },
        {
          headers: {
            Authorization: `Bearer ${userData.jwt}`,
          },
        },
      );
      console.log(status);

      if (status === 201) {
        toast.success("Success Edit Todo");
        setQueryVersion((prev) => prev + 1);
        onCloseNewTodoModal();
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsUpdating(false);
    }
  };

  const onSubmitDelete = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { status } = await axiosInstance.delete(
      `/todos/${todoToEdit.documentId}`,
      {
        headers: {
          Authorization: `Bearer ${userData.jwt}`,
        },
      },
    );

    if (status === 204) {
      onCloseDeleteModal();
      setQueryVersion((prev) => prev + 1);
      toast.error("Todo is deleted");
    }
  };

  // =====================
  const strogeKey = "loggedInUser";
  const LoggedInUser = localStorage.getItem(strogeKey);
  const userData = LoggedInUser ? JSON.parse(LoggedInUser) : null;

  const { isLoading, error, data } = useAuthQuery({
    queryKey: ["todoList", `${queryVersion}`],
    endpoint: "/users/me?populate=*",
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

  return (
    <>
      <div className="container mx-auto p-5 space-y-3 mt-7">
        <div className="mx-auto flex justify-center my-10 space-x-3">
          <Button
            onClick={onOpenNewTodoModal}
            className="bg-indigo-600 hover:bg-indigo-700 px-3 "
            width="w-fit"
          >
            Post Todo
          </Button>
          <Button
            onClick={onGenerateTodos}
            className="bg-indigo-600 hover:bg-indigo-700 px-3 "
            width="w-fit"
          >
            Generate Todos
          </Button>
        </div>
        {data.todos.length ? (
          data.todos.map((todo: ITodo) => (
            <Todo
              key={todo.id}
              id={todo.id}
              title={todo.title}
              onClickEditModal={() => onOpenEditModal(todo)}
              onClickDeleteModal={() => onOpenDeleteModal(todo)}
            />
          ))
        ) : (
          <h1>There is no Todo</h1>
        )}
      </div>
      {/* Edit Todo Modal */}
      <Modal
        isOpen={isEditModalOpen}
        closeModal={onCloseEditModal}
        title="Edit Todo"
      >
        <form className="space-y-2" onSubmit={onSubmitEdit}>
          <Input
            name="title"
            onChange={onChangeHandler}
            value={todoToEdit.title}
          />
          <Textarea
            name="description"
            onChange={onChangeHandler}
            value={todoToEdit.description}
          />
          <div className="space-x-2 flex justify-end items-center">
            <Button
              className="bg-gray-400 hover:bg-gray-500"
              width="w-fit"
              type="button"
              onClick={onCloseEditModal}
            >
              Cancel
            </Button>
            <Button
              className="bg-indigo-700 hover:bg-indigo-800 px-3"
              width="w-fit"
              isLoading={isUpdating}
              type="submit"
            >
              Update
            </Button>
          </div>
        </form>
      </Modal>
      {/* Delete Todo Modal */}
      <Modal
        isOpen={isDeleteModalOpen}
        closeModal={onCloseDeleteModal}
        title="Are you sure you want to remove this todo from your store ?"
        description="Deleting this todo will remove it permenantly from your inventory. Any associated data, sales history, and other related information will also be deleted. Please make sure this is the intended action."
      >
        <form className="space-y-3" onSubmit={onSubmitDelete}>
          <div className="space-x-2.5 flex justify-end items-center">
            <Button
              className="bg-gray-400 hover:bg-gray-500"
              width="w-fit"
              onClick={onCloseDeleteModal}
              type="button"
            >
              Cancel
            </Button>
            <Button
              className="bg-red-900 hover:bg-red-700 px-3"
              width="w-fit"
              type="submit"
              // isLoading={isUpdating}
            >
              Yes,remove
            </Button>
          </div>
        </form>
      </Modal>
      {/* New Todo Modal */}
      <Modal
        isOpen={isNewTodoModalOpen}
        closeModal={onCloseNewTodoModal}
        title="Post a new Todo"
      >
        <form className="space-y-2" onSubmit={onSubmitAdd}>
          <Input
            name="title"
            onChange={onChangeAddHandler}
            value={todoToAdd.title}
          />
          <Textarea
            name="description"
            onChange={onChangeAddHandler}
            value={todoToAdd.description}
          />
          <div className="space-x-2 flex justify-end items-center">
            <Button
              className="bg-gray-400 hover:bg-gray-500"
              width="w-fit"
              type="button"
              onClick={onCloseNewTodoModal}
            >
              Cancel
            </Button>
            <Button
              className="bg-indigo-700 hover:bg-indigo-800 px-3"
              width="w-fit"
              isLoading={isUpdating}
              type="submit"
            >
              Post
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
};

export default TodoList;
