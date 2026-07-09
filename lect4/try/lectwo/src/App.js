import logo from './logo.svg';
import './App.css';
import Home from './home';  
import Layout from './layout';
import Contact from './contact';

import {Router, Route,Routes, Navigate} from 'react-router-dom';
import Movielist from './netflix';
import Moviedetail from './moviedetail';
import Adminshow from './admin';

function App() {
       
      
        return (
     
      <>
      <Routes>
  
  <Route  element={<Layout/>}>
  <Route index element={<Home/>}></Route>
  <Route path="/contact" element={<Contact/>}></Route>
  <Route path="/movie" element={<Movielist/>}></Route>
  <Route path="/movie/:id" element={<Moviedetail/>}></Route>

  <Route path="/admin" element={<Adminshow/>}></Route>





</Route>




</Routes>

      </>

        );
      }

export default App;
