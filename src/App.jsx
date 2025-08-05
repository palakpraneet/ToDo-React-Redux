import "./index.css";
import Header from "./components/Header";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";
import FilterItem from "./components/FilterItem";

function App() {
  return (
    <>
      <div className="bg-gray-100 h-[90vh] mt-0 p-10">
        <div className="mt-10">
          <Header />
        </div>
        <div className="max-w-md mx-auto mt-4 bg-white p-6 rounded-lg shadow-md border border-gray-300">
          <div className="-mx-6 pb-4 border-b border-b-gray-400 mb-4 px-6">
            <TaskInput />
          </div>
          <div className="-mx-6 pb-4 border-b border-b-gray-400 mb-4 px-6">
            <TaskList />
          </div>
          <FilterItem />
        </div>
      </div>
    </>
  );
}

export default App;
