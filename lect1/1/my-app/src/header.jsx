import React from 'react';
import { Carousel } from 'react-bootstrap';

function SliderComponent() {
  return (
<Carousel>
      <Carousel.Item>
        <img
          className="d-block w-100"
          src="https://www.renderhub.com/petar-doychev/lily-flowers-rigged-animated/lily-flowers-rigged-animated-01.jpg"
          alt="First slide"
        />
        <Carousel.Caption>
          <h3>First Slide Label</h3>
          <p>Sample description for first slide.</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100"
          src="https://www.pixelstalk.net/wp-content/uploads/image11/Rose-garden-wallpaper-4K-with-a-variety-of-roses-in-different-colors-620x349.jpg"
          alt="Second slide"
        />
        <Carousel.Caption>
          <h3>Second Slide Label</h3>
          <p>Sample description for second slide.</p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default SliderComponent;
