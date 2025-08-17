import { Link } from "react-router-dom";
import { useAppSelector, useAppDispatch } from "../store";



const Header = () => {
  // const user = useAppSelector((state) => state.user.user)
  const user = useAppSelector((state) => {
  console.log("STATE", state);
  return state.user.user;
});

  return (
    <header className="bg-primary h-8 py-2 flex items-center w-full justify-center">
      <div className="px-8 text-sm font-medium text-text flex max-w-6xl w-full justify-end items-center">
        {user ? (
          <div className="flex gap-4 items-center justify-center">
            <p className="text-xl  sm:text-sm">Hallo, {user.user.name}</p>
          </div>
        ) : (
          <ul className="flex gap-4 items-center justify-center">
            <li className="hover:underline">
              <Link to="login">Login</Link>
            </li>
            <span className="w-0 border-[1px] h-4 flex justify-center border-text/80"></span>
            <li className="hover:underline">
              <Link to="/register">Register</Link>
            </li>
          </ul>
        )}
      </div>
    </header>
  );
};

export default Header;
