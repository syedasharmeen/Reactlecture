import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

import { useEffect, useState } from 'react';

function MovieListA() {
    
  const [movie,setMovie]=useState([]);
  useEffect(()=>{
    fetch("https://66051af12ca9478ea17f53a8.mockapi.io/movie")
    .then((data) => data.json())
  
    .then((movieList)=>setMovie(movieList));
    },[]
   );


  return (
    
    <div className="App">
   
     <h1>Admin panal</h1>
   <div className="container">
        <div className="row">
          {movie.map((mov, index) => (
            <div className="col-md-8" key={index}>
              <CardA
                imgsrc={mov.imgsrc}
                title={mov.title}
                name={mov.name}
                link={mov.link}
                id={mov.id}
                key={mov.id}
           
           
              />
            
            </div>
          ))}
        </div>
        </div>
      
      </div>
  );
}

function CardA(props) {
 
    return (
  
      <tr >
        <td>{props.id}</td>
        <td>
          <img src={props.imgsrc} className="card-img-top img-fluid" alt={props.title} />
        </td>
        <td>
          <h5 className="card-title">{props.title}</h5>
          <p className="card-text">{props.name}</p>
        </td>
        <td>
          <a href={props.link} className="btn btn-primary mr-2" target="_blank"> Watch Now </a>
          </td>
          <td>
      
        </td>
  

  
      </tr>
    
    );
  };
  





export default MovieListA;