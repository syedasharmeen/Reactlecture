import React from "react";
import { useParams } from "react-router-dom";

function UserDetail({ movie }) {
  const { id } = useParams();
  const user = movie.find((item,index) => index.toString() === id);

  if (!user) {
    return <div>User not found</div>;
  }

  return (
    <div>
      <h2>User Detail</h2>
      <img src={user.imgsrc} alt={user.name} />
      <p>{user.name}</p>
    </div>
  );
}

export default UserDetail;
