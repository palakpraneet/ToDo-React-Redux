import { useSelector } from "react-redux";
import TaskItem from "./TaskItem";

const TaskList = () => {
  const tasks = useSelector((state) => state.task.tasks);
  const filter = useSelector((state) => state.filter);

  const filteredTasks = tasks.filter((task) => {
    if (filter === "complete") return task.completed;
    else if (filter === "incomplete") return !task.completed;
    else return true;
  });

  return (
    <div>
      <ul>
        {filteredTasks.length ? (
          filteredTasks.map((task) => {
            return <TaskItem key={task.id} task={task} />;
          })
        ) : (
          <div>No Tasks to show</div>
        )}
      </ul>
    </div>
  );
};

export default TaskList;
