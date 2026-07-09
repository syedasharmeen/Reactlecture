// UserList.js
import React from 'react';
import User from './user';

const UserList = ({ movie }) => {
  return (
    <div>
      <h1>User List</h1>
      {/* {movie.map((item) => (
        
            <User name={item.name} imgsrc={item.imgsrc}></User>
             
      ))} */}
      {movie.map((item, index) => (
        <User key={index} name={item.name} imgsrc={item.imgsrc} index={index} />
      ))}
    </div>
  );
}

export default UserList;
