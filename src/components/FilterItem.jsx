import { useDispatch } from "react-redux";
import { setFilter } from "../features/filter/filterSlice";

const FilterItem = () => {
  const dispatch = useDispatch();

  const filters = ["all", "complete", "incomplete"];

  return (
    <div className="h-6 mx-8">
      <div className="flex justify-between items-center">
        {filters.map((f) => {
          return (
            <div
              key={f}
              className="border border-gray-300 py-1 px-3 rounded-md cursor-pointer"
              onClick={() => dispatch(setFilter(f))}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FilterItem;
