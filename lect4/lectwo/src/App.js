import logo from './logo.svg';
import './App.css';

import {Router, Route,Routes, Navigate} from 'react-router-dom';
import Layout from './layout';
import Contact from './contact';

import About from './about';
import Home from './home';   
import React from 'react';
import MovieList from './netflix';
import Moviedetail from './moviedetail';


function App() {
  
 return(
  
  
  <div className=''>


<Routes>
  
  <Route  element={<Layout/>}>
  <Route index element={<Home/>}></Route>
  <Route path="/contact" element={<Contact/>}></Route>
  <Route path="/about" element={<About/>}></Route>

  <Route path="/movie" element={<MovieList/>}></Route>
  <Route path="/movie/:id" element={<Moviedetail/>}></Route>

<Route path="/aboutus" element={<Navigate replace to="/about"></Navigate>}></Route>

</Route>




</Routes>

 </div>
 
 
  );}
export default App;




















