import { Outlet, Link, NavLink } from "react-router-dom";
import Contact from "./contact";
import Navbar from "./nav";

const Layout = () => {
  return (
    <>
    <Navbar></Navbar>

      <Outlet />
    </>
  )
};

export default Layout;