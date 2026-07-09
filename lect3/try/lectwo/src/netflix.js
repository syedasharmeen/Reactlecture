import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Modal, Button } from 'react-bootstrap';

function Card(props){

  const [showModal, setShowModal] = useState(false);

  const handleCloseModal = () => setShowModal(false);
  const handleShowModal = () => setShowModal(true);



return(
<>
<div class="card" style={{width: '18rem'}}>
  <img class="card-img-top" src={props.imgsrc} alt="Card image cap"/>
  <div class="card-body">
    <h5 class="card-title">{props.title}</h5>
    <p class="card-text">{props.content}</p>
    <a href={props.link} class="btn btn-primary">Watch Now</a>
    <button onClick={handleShowModal}>Click</button>
  </div>
</div>
 <Modal show={showModal} onHide={handleCloseModal}>
 <Modal.Header closeButton>
   <Modal.Title>{props.title}</Modal.Title>
 </Modal.Header>
 <Modal.Body>
   <p>{props.content}</p>
   {/* You can add more content to the modal body here */}
 </Modal.Body>
 <Modal.Footer>
   <Button variant="secondary" onClick={handleCloseModal}>
     Close
   </Button>
   <a href={props.link} className="btn btn-primary">Watch Now</a>
 </Modal.Footer>
</Modal>
</>

);

}

export default Card;