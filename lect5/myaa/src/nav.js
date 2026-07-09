import { NavLink } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import React from "react";

const Navbar = () => {
  return (

    //property name should be camel case//
    <nav style={{ backgroundColor: '#333' }}>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }} >
        <li style={{ display: 'inline', marginRight: '10px' }}>
          <NavLink to="/" style={{ color: 'white', textDecoration: 'none', padding: '10px' }} activeClassName="active-link" exact>
            Home
          </NavLink>
        </li>
        <li style={{ display: 'inline', marginRight: '10px' }}>
          <NavLink to="/contact" style={{ color: 'white', textDecoration: 'none', padding: '10px' }} activeClassName="active-link">
            Contact
          </NavLink>
        </li>
        <li style={{ display: 'inline', marginRight: '10px' }}>
          <NavLink to="/movie" style={{ color: 'white', textDecoration: 'none', padding: '10px' }} activeClassName="active-link">
            Movie
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
