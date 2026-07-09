import  React  from "react";

 function Darkmood ()
{
    let display=document.body.style;
    if(display.backgroundColor==="white"){
    display.backgroundColor="black";}
    else{
        display.backgroundColor="white";
    }


    return(
<button onClick={Darkmood}> Dark Mood </button>
    );

}
export default Darkmood;