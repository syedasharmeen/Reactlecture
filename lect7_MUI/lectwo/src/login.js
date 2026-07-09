import React, { useState } from 'react';
import { Form } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

import Button from '@mui/material/Button';

const LoginForm = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleUsernameChange = (e) => {
    setUsername(e.target.value);
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username === 'admin' && password === 'aptech') {
      console.log('Username:', username);
      console.log('Password:', password);
      navigate('/admin');
    }
  };

  return (
    
    <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "100vh" }}>
      <div>
        <h2>Login</h2>
        <Form onSubmit={handleSubmit}>
          {/* <Form.Group controlId="username">
            <Form.Label>Username:</Form.Label>
            <Form.Control
              type="text"
              value={username}
              onChange={handleUsernameChange}
              required
            />
          </Form.Group> */}


<FormControl error variant="standard">
        <InputLabel htmlFor="component-error">Name</InputLabel>
        <Input
          id="component-error"
          defaultValue="Composed TextField"
          aria-describedby="component-error-text"
          value={username}
          onChange={handleUsernameChange}
          required
        />
        <FormHelperText id="component-error-text">Error</FormHelperText>
      </FormControl>
          <Form.Group controlId="password">
            <Form.Label>Password:</Form.Label>
            <Form.Control
              type="password"
              value={password}
              onChange={handlePasswordChange}
              required
            />
          </Form.Group>
          <Button variant="contained" color="success" type="submit">
       Login
      </Button>
        </Form>

        
      </div>
    </div>
  );
};

export default LoginForm;
