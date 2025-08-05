import {
  PencilSquareIcon,
  TrashIcon,
  XMarkIcon,
  CheckIcon,
} from "@heroicons/react/24/solid";
import { useDispatch, useSelector } from "react-redux";
import { taskActions } from "../features/task/taskSlice";
import { useState } from "react";

const TaskItem = ({ task }) => {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [editedValue, setEditedValue] = useState(task.name);

  const toggleTask = (id) => {
    dispatch(taskActions.toggleCompleted(id));
  };

  const editTask = (id, name) => {
    dispatch(taskActions.edited({ id: id, name: name }));
    setIsEditing(false);
  };

  const deleteTask = (id) => {
    dispatch(taskActions.deleted(id));
  };

  return (
    <li className="flex items-center justify-between py-2 px-4 bg-white shadow-sm rounded-md mb-2 hover:shadow-md transition">
      {!isEditing && (
        <div className="flex items-center gap-2">
          {/* <input
            type="checkbox"
            checked={task.completed}
            onChange={() => toggleTask(task.id)}
            className="w-5 h-5 accent-green-400 cursor-pointer rounded-full border-2 border-gray-300 checked:bg-green-600 checked:border-green-500 appearance-none flex items-center justify-center"
          /> */}
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => toggleTask(task.id)}
            className="w-5 h-5 accent-green-300 checked:bg-green-300 checked:shadow-2xl checked:border-green-300"
          />
          <span>{task.name}</span>
        </div>
      )}

      {isEditing && (
        <div>
          <input
            type="text"
            id="task"
            placeholder="Add a new task"
            value={editedValue}
            onChange={(e) => setEditedValue(e.target.value)}
            className="border border-gray-200 rounded-[5px] w-[80%] h-8 p-3 focus:outline-0 focus:shadow-md"
          />
        </div>
      )}

      {!isEditing && (
        <div className="flex gap-1">
          <PencilSquareIcon
            className="size-8 text-blue-400 border border-gray-500 p-[3px] rounded-sm hover:text-blue-600 cursor-pointer"
            onClick={() => setIsEditing(true)}
          ></PencilSquareIcon>
          <TrashIcon
            className="size-8 text-red-500 border border-gray-400 p-[3px] rounded-sm hover:text-red-600 cursor-pointer"
            onClick={() => deleteTask(task.id)}
          ></TrashIcon>
        </div>
      )}

      {isEditing && (
        <div className="flex gap-1">
          <CheckIcon
            className="size-8 text-blue-400 border border-gray-500 p-[3px] rounded-sm hover:text-blue-600 cursor-pointer"
            onClick={() => editTask(task.id, editedValue)}
          ></CheckIcon>
          <XMarkIcon
            className="size-8 text-red-500 border border-gray-400 p-[3px] rounded-sm hover:text-red-600 cursor-pointer"
            onClick={() => setIsEditing(false)}
          ></XMarkIcon>
        </div>
      )}
    </li>
  );
};

export default TaskItem;
