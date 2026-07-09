import styled from 'styled-components'

const H1 = styled.h1`
color: red;
font-size: 4rem;
`

const Myp=styled.p`
background-color:red;
font-size:5rem;
color:yellow;

`

const DefaultButton = styled.button`
background-color: #645cfc;
border: none;
padding: 10px;
color: white;
`

function MyApp() {
  return (
    <div>
      <H1>Styled Components</H1>
      <p>Cillum culpa deserunt enim et eiusmod quis proident consequat tempor ipsum sunt esse.</p>
      <button>Click ME!</button>
      <DefaultButton>Next</DefaultButton>
      <Myp>hello its my  paragraph</Myp>
    </div>
  );
}

export default MyApp;