import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';


function Card(props) {
    return (
        <div className="card">
         <img src={props.imgsrc} className="card-img-top img-fluid" alt={props.title} />
          <div className="card-body">
            <h5 className="card-title">{props.title}</h5>
            <p className="card-text">{props.name}</p>
            <a href={props.link} className="btn btn-primary" target="_blank">Watch Now</a>
          </div>
        </div>
      );
    };
    
export default Card;
