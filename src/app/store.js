import { configureStore } from "@reduxjs/toolkit";
import taskReducer from "../features/task/taskSlice";
import filterReducer from "../features/filter/filterSlice";

export const store = configureStore({
  reducer: {
    task: taskReducer,
    filter: filterReducer,
  },
});

export default store;
