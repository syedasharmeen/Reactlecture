import React from 'react'
import Navbar from './nav'

const Contact = () => {

  const formStyle = {
    maxWidth: '400px',
    margin: '0 auto',
    padding: '20px',
    border: '1px solid #ccc',
    borderRadius: '5px',
    backgroundColor: 'DodgerBlue',
    color: 'white',
    fontFamily: 'Arial',
  };

  const inputStyle = {
    width: '100%',
    padding: '10px',
    borderRadius: '5px',
    border: '1px solid #ccc',
    marginBottom: '20px',
    boxSizing: 'border-box',
  };

  const submitButtonStyle = {
    backgroundColor: 'DodgerBlue',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    cursor: 'pointer',
    borderRadius: '5px',
  };

  const mystyle={
    backgroundColor:"red",
    fontFamily:"Arial",
  
  }

  const newst={
    backgroundColor:"blue",
    fontFamily:"sans-serif",
  }

  return (
    <div>

<p style={newst}>new style</p>
      
      <p style={mystyle}>hello</p>
        <div style={formStyle}>
        <h2>Contact Us</h2>
        <form action="#" method="post">
          <input type="text" placeholder="Name" style={inputStyle} required />
          <input type="email" placeholder="Email" style={inputStyle} required />
          <textarea placeholder="Message" rows="4" style={inputStyle} required></textarea>
          <input type="submit" value="Submit" style={submitButtonStyle} />
        </form>
      </div>
    </div>
  )
}

export default Contact