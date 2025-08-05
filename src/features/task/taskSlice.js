import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  tasks: [
    {
      id: 1,
      name: "Task 1",
      completed: false,
    },
    {
      id: 2,
      name: "Task 2",
      completed: true,
    },
  ],
  filter: "",
};

export const TaskSlice = createSlice({
  name: "task",
  initialState,
  reducers: {
    added: (state, action) => {
      const newTask = {
        id: nanoid(),
        name: action.payload,
        completed: false,
      };
      state.tasks.push(newTask);
    },
    toggleCompleted: (state, action) => {
      const toggledTask = state.tasks.find((x) => x.id === action.payload);
      toggledTask.completed = !toggledTask.completed;
    },
    edited: (state, action) => {
      const editedTask = state.tasks.find((x) => x.id === action.payload.id);
      editedTask.name = action.payload.name;
    },
    deleted: (state, action) => {
      state.tasks = state.tasks.filter((x) => x.id !== action.payload);
    },
  },
});

export default TaskSlice.reducer;
export const taskActions = TaskSlice.actions;
