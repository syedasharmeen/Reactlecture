import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import CardA from './netflixA';
import { useEffect, useState } from 'react';
import { useNavigate } from "react-router-dom";
function MovieListA() {
    
  const [movie,setMovie]=useState([]);// must use [] here

  const getdata = ()=>{
    fetch("https://66051af12ca9478ea17f53a8.mockapi.io/movie")
    .then((data) => data.json())
  
    .then((movieList)=>setMovie(movieList));
    }
  useEffect(()=>getdata(),[]
   );

  // .then((movieList) => {
  //     console.log(movieList);
  // })},[]);

  const deleteMovie = (id) => {
    fetch(`https://66051af12ca9478ea17f53a8.mockapi.io/movie/${id}`, {
      method: "DELETE"
    }).then(() => getdata());




  };
  const navigate=useNavigate();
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
              deletebutton={ <button onClick={()=>deleteMovie(mov.id)}   className="btn btn-danger">Delete</button>}
              editbutton={ <button onClick={()=>navigate(`/movie/edit/${mov.id}`)}   className="btn btn-danger">Edit</button>}  
              />
            
            </div>
          ))}
        </div>
        </div>
        <button onClick={()=>navigate("/addmovie")}   className="btn btn-info">Add Movie</button>
      </div>
  );
}

export default MovieListA;