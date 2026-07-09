import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate } from "react-router-dom";


function Card(props) {
  const navigate=useNavigate();
  const navigate2=useNavigate();
     return (
         <div className="card" onClick={()=>navigate2(`/movie/${props.id}`)}>
           <p>{props.id}</p>
          <img src={props.imgsrc} className="card-img-top img-fluid" alt={props.title} />
           <div className="card-body">
             <h5 className="card-title">{props.title}</h5>
             <p className="card-text">{props.name}</p>
             <a href={props.link} className="btn btn-primary" target="_blank">Watch Now</a>
             <button onClick={()=>navigate(`/movie/${props.id}`)}>info</button>
           
           </div>
         </div>
       );
     };

export default Card;
