import { CheckIcon } from "@heroicons/react/24/solid";

const Header = () => {
  return (
    <div className="flex justify-center items-center">
      <CheckIcon className="w-5 h-5 bg-green-500 text-white mr-2 rounded-[5px]"></CheckIcon>
      <h2 className="text-black text-3xl font-bold">Mini Task Manager</h2>
    </div>
  );
};

export default Header;
