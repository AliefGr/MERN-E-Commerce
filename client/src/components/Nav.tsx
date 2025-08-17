import { NavLink, useNavigate } from "react-router-dom";
import NavList from "./NavList";
import { BsCart3 } from "react-icons/bs";
import { HiMenuAlt1 } from "react-icons/hi";
import { useAppSelector, useAppDispatch } from "../store";
import customAPI from "../api";
import { logoutUser } from "../features/userSlice";

const Nav = () => {
  const user = useAppSelector((state) => state.user.user)
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const handleLogout =  async () => {
       try {
      await customAPI.post("/auth/logout");
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      dispatch(logoutUser());
      navigate("/");
    }
  }
  return (
    <nav className="bg-primary h-20 flex w-full ">
      <div className="navba w-full mx-auto max-w-6xl px-8 flex justify-between">
        <div className=" flex justify-center items-center gap-5">
          <NavLink to="/" className="hidden lg:flex text-3xl text-text font-bold text-textClr">
            Logo
          </NavLink>
          {/* Mobile */}
          <div className="dropdown cursor-pointer lg:hidden">
            <span tabIndex={0} className="">
                <HiMenuAlt1 className="text-3xl"/>
            </span>
            <ul className="menu menu-md dropdown-content mt-3 z-[1] p-2 shadow bg-base-200 rounded-md w-52" tabIndex={0}>
                <NavList />
            </ul>
          </div>
          <div className="hidden lg:flex">
            <ul className="text-textClr flex gap-4">
                <NavList />
            </ul>
          </div>
        </div>
        <div className=" flex justify-center items-center gap-4">
          <NavLink to="/cart" className="btn btn-ghost btn-circle btn-md relative">
            <div className="indicator relative">
              <BsCart3 className="text-textClr text-2xl font-bold" />
              <span className="indicator-item badge-sm rounded-full badge-ghost ">0</span>
            </div>
          </NavLink>
          {user && (
            <button className="btn btn-ghost btn-outline btn-md" onClick={handleLogout}>Logout</button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Nav;
