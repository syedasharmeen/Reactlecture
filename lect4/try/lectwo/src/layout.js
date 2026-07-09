import React from 'react';
import Header from './header';
import { Outlet } from 'react-router-dom';
import Footer from './footer';

function Layout() {
  return (
    <div>

<Header></Header>
<Outlet></Outlet>
<Footer></Footer>

    </div>
  )
}

export default Layout;