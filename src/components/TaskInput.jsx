import { useDispatch } from "react-redux";
import { taskActions } from "../features/task/taskSlice";
import { useRef, useState } from "react";

const TaskInput = () => {
  // const [newTask, setNewTask] = useState('')
  const newTask = useRef("");
  const dispatch = useDispatch();

  const handleInput = () => {
    dispatch(taskActions.added(newTask.current.value));
    newTask.current.value = "";
  };

  return (
    <>
      <div className="flex justify-center w-full gap-1 mt-4">
        <input
          type="text"
          id="task"
          placeholder="Add a new task"
          ref={newTask}
          onChange={() => {}}
          className="border border-gray-400 rounded-[5px] w-[80%] h-10 p-3"
        />
        <button
          onClick={() => handleInput()}
          className="w-[20%] bg-blue-500 rounded-[5px] text-white font-bold cursor-pointer hover:bg-blue-600 "
        >
          Add
        </button>
      </div>
      {/* <hr className="w-full my-4 text-gray-500 bg-gray-500" /> */}
    </>
  );
};

export default TaskInput;
