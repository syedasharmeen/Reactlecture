import React from 'react'
import { useParams } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useEffect, useState } from 'react';
function Moviedetail() {

  const { id }=useParams();
  console.log(id);
const [movie,setMovie]=useState({});
useEffect(()=>{
  fetch(`https://66051af12ca9478ea17f53a8.mockapi.io/movie/${id}`)
  .then((data) => data.json())

  .then((movieList)=>setMovie(movieList));
  },[]
  );

   if (!movie) {
    return <div>No movie found</div>;
  }
  return (
    <>
    <div className="container">
    <div className="row">
    <div className="col-md-4">
    <div className="card">
    <img src={movie.imgsrc} className="card-img-top img-fluid" alt={movie.title} />
     <div className="card-body">
       <h5 className="card-title">{movie.title}</h5>
       <p className="card-text">{movie.name}</p>
       <a href={movie.link} className="btn btn-primary" target="_blank">Watch Now</a>
     </div>
     </div>
   </div>
</div>
</div>
</>

  );
}

export default Moviedetail;