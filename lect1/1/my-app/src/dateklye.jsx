import React from 'react';
import { Container } from 'react-bootstrap';


function Datewalakaam() {

const fname="Abdullha writes";
let curre=new Date();
curre=curre.getHours();

const cssStyle={};
let greet="";
var myrandom=Math.random()

if(curre>=1 && curre <13){

  greet="Good Morning";
  cssStyle.color="red";
  document.body.style.backgroundColor = "lightyellow";
 
}

else if(curre>=13 && curre <19){

  greet="Good Afternoon";
  cssStyle.color="red";
  document.body.style.backgroundColor = "lightblue";
}




    return (

   
// {/* javascript k andar html usky andar javascript is called jsx       */}


 <h1>
    {myrandom}
   {curre}

 <br></br>
  {greet}





</h1>

  );
}

export default Datewalakaam;