import Button from "./Button";

interface IProps {
  id: number;
  title: string;
  onClickEditModal: () => void;
  onClickDeleteModal: () => void;
}

const Todo = ({ id, title, onClickEditModal, onClickDeleteModal }: IProps) => {
  return (
    <div className="flex justify-between px-3 py-1.5 max-w-3xl mx-auto bg-white hover:bg-gray-300 rounded ">
      <div className="flex items-center justify-center">
        <p className="m-0 font-medium">{`${id} - ${title}`}</p>
      </div>
      <div className="space-x-1.5 flex items-center">
        <Button
          className="bg-indigo-600 hover:bg-indigo-300 text-white"
          onClick={onClickEditModal}
        >
          Edit
        </Button>
        <Button
          className="bg-red-500 hover:bg-red-700 text-white"
          onClick={onClickDeleteModal}
        >
          Delete
        </Button>
      </div>
    </div>
  );
};

export default Todo;
