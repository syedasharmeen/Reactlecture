import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link, useNavigate } from 'react-router-dom';


 

function User({ name, imgsrc ,index}) {
  const navigate = useNavigate();
  const navigate2 = useNavigate();

  const handleClick = () => {
  
    navigate(`/movie/${index}`);
  };
  const handleClick2 = () => {
  
    navigate2(`/contact`);
  };
  return (
    <div>
    <div class="card" style={{width: '18rem'}} onClick={handleClick}>
    <img class="card-img-top" src={imgsrc} alt="Card image cap"></img>
    <div class="card-body">
      <h5 class="card-title">{name}</h5>
      <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
      <a href="#" class="btn btn-primary">Boook Now</a>
    </div>
  </div>
    <button class="btn btn-primary" onClick={handleClick2}>Boook Now</button>
    </div>
  );
}

export default User;
