import React from 'react'
import { NavLink } from 'react-router-dom'
import './index.css';
function Header() {
  return (
   <>
   <nav>

{/* <ul>
    <li>
        <Link to="/">Home</Link>
    </li>
    <li>
        <Link to="/contact">Contact</Link>
    </li>

    <li>
        <Link to="/about">About</Link>
    </li>
</ul> */}

<ul>
        <li>
          <NavLink exact to="/" activeClassName="active">Home</NavLink>
        </li>
        <li>
          <NavLink to="/contact" activeClassName="active">Contact</NavLink>
        </li>
        <li>
          <NavLink to="/aboutus" activeClassName="active">About</NavLink>
        </li>
        <li>
          <NavLink to="/movie" activeClassName="active">Movie</NavLink>
        </li>
      </ul>
   </nav>
   
   
   
   </>
  )
}

export default Header;