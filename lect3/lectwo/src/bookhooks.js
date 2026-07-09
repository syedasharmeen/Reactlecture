import React, { useEffect, useState } from "react";


function Addhook(){

let [like,setlike]=useState(10);



return(


<div>

<button onClick={()=>{ setlike(like+1);
        console.log(like)  }}> LIKE 👍 </button>
 


 <h1>👍{like} </h1>
 <h1>{like} 👍</h1>




 <p>{like} </p>



</div>

);
}


export default Addhook;