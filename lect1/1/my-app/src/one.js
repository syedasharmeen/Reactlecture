import img from "./images/car.jpg";
import { Card, Button } from 'react-bootstrap';
function Salam(props){

return(


<>

<Card style={{ width: '18rem' }}>
<Card.Img variant="top" src={props.img} />
<Card.Body>
  <Card.Title>{props.title}</Card.Title>
  <Card.Text>
   {props.detail}
  </Card.Text>
  <a href={props.link} className="btn btn-primary" target="_blank">Watch Now</a>
</Card.Body>
</Card>









</>

);


}

export default Salam;