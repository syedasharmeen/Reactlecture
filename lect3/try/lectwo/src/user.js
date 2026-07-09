import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
function User(){


  const data=[
{
name:"ammar",pi:"https://media.licdn.com/dms/image/C4E03AQHRJjfIMJVQJA/profile-displayphoto-shrink_200_200/0/1656575020664?e=2147483647&v=beta&t=LXTT4a9YPL1LvOV52k3BN2dGaPXj-zyiMwxejCzDPDU"
}
,{
  name:"Rafay",pi:"https://media.licdn.com/dms/image/C4E03AQHRJjfIMJVQJA/profile-displayphoto-shrink_200_200/0/1656575020664?e=2147483647&v=beta&t=LXTT4a9YPL1LvOV52k3BN2dGaPXj-zyiMwxejCzDPDU"
  },{
    name:"Ali",pi:"https://media.licdn.com/dms/image/C4E03AQHRJjfIMJVQJA/profile-displayphoto-shrink_200_200/0/1656575020664?e=2147483647&v=beta&t=LXTT4a9YPL1LvOV52k3BN2dGaPXj-zyiMwxejCzDPDU"
    },{
      name:"NFT",pi:"https://media.licdn.com/dms/image/C4E03AQHRJjfIMJVQJA/profile-displayphoto-shrink_200_200/0/1656575020664?e=2147483647&v=beta&t=LXTT4a9YPL1LvOV52k3BN2dGaPXj-zyiMwxejCzDPDU"
      }

  ]
  
  
  
  return(
<section>


<h2 className="user-name">
{data.map((abc) =>( 

<>
<img className="user-profile-pic" src={abc.pi} alt={abc.name}>

</img>
Hello , <span className="user-first-name">{abc.name} 😊 </span> 
</>
))}

</h2>
</section>


   );



}
export default User;
