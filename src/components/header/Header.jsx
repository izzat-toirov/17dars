import React from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
const Header = () => {
  const {pathname} = useLocation()
  return (
    <header className="flex h-20 items-center gap-5  bg-black text-black text-center justify-center">
      <NavLink className="border  w-20 h-7 rounded-full bg-white" to={"/user"}>User</NavLink>
      <NavLink className="border  w-20 h-7 rounded-full bg-white" to={"/login"}>Login</NavLink>
      <NavLink className="border  w-20 h-7 rounded-full bg-white" to={"/"}>Home</NavLink>
    </header>
  );
};

export default Header;
