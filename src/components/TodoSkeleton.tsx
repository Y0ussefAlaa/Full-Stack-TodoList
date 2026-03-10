const TodoSkeleton = () => {
  return (
    <div className="flex justify-between items-center px-3 h-15 py-1.5 max-w-3xl mx-auto bg-gray-100 rounded">
      <div className="h-4 bg-default rounded-full w-55 bg-gray-200"></div>
      <div className="flex space-x-2 items-center ">
        <div className="h-9  bg-gray-200 rounded w-20 cursor-pointer"></div>
        <div className="h-9 bg-gray-200 rounded w-20 cursor-pointer"></div>
      </div>
    </div>
  );
};

export default TodoSkeleton;
