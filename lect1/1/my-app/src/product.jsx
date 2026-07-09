import React from 'react';
import { Card, Button, Row, Col, Container } from 'react-bootstrap';

function ProductComponent() {
  const products = [
    { id: 1, name: 'Product 1', price: '$10', img: 'https://help.rangeme.com/hc/article_attachments/360006928633/what_makes_a_good_product_image.jpg' },
    { id: 2, name: 'Product 2', price: '$20', img: 'https://i0.wp.com/thestoriedrecipe.com/wp-content/uploads/2019/10/IMG_8704.jpg?resize=1200%2C815' },
    { id: 3, name: 'Product 3', price: '$30', img: 'https://www.fitmittenkitchen.com/wp-content/uploads/2017/08/Toronto-Photo-Workshop-13.jpg' },
  ];


  return (


    <Container className="my-4">
      <h2 className="text-center mb-4">Our Products</h2>
      <Row>
        {products.map((mera) => (
          <Col md={4} key={mera.id}>
            <Card className="mb-4">
              <Card.Img variant="top" src={mera.img} />
              <Card.Body className="text-center">
                <Card.Title>{mera.name}</Card.Title>
                <Card.Text>{mera.price}</Card.Text>
                <Button variant="primary">Buy Now</Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default ProductComponent;
