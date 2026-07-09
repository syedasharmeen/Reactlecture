import logo from './logo.svg';
import './App.css';
import Card from './netflix';
import User from './user'




//////----------------------------------------------------- JSX    --------------------------------------

// // diffrence between let and const


// const fname="Abdullha writes";
// let curre=new Date();
// curre=curre.getHours();

// const cssStyle={};
// let greet="";

// if(curre>=1 && curre <12){

//   greet="Good Morning";
//   cssStyle.color="red";
//   document.body.style.backgroundColor = "lightyellow";
// }

// else if(curre>=12 && curre <19){

//   greet="Good Afternoon";
//   cssStyle.color="red";
//   document.body.style.backgroundColor = "lightblue";
// }


//  function App() {

//   return (
   
//   <>
//     <div className="App">
// {/* javascript k andar html usky andar javascript is called jsx       */}

// <h1 style={{color:'red'}}>{fname}</h1>

// <h1>
// {
//   Math.random()

// // expression laga skty hain statements ni laga skty 
//   // if(userdasd)
// }

// </h1>


// <h1>
//   {curre}

// <br></br>
//   {greet}





// </h1>








// ------------------------------------------------next task----------------------------------------------------------

{/* 
//  <>
// <div>
// <div className="container">
//       <div className="row">
//         <div className="col-md-4">
//         <Card imgsrc="https://images.hindustantimes.com/img/2023/01/25/550x309/pathaan_movie_review_1674631292696_1674631292838_1674631292838.jpeg" title="Pathan" name="An Indian agent races against a doomsday clock as a ruthless mercenary, with a bitter vendetta, mounts an apocalyptic attack against the country." 
// link="https://www.imdb.com/video/vi4125082905/?playlistId=tt12844910&ref_=tt_pr_ov_vi"></Card>
//         </div>
//         <div className="col-md-4">
//         <Card imgsrc="https://static.toiimg.com/thumb/msid-104912751,width-400,resizemode-4/104912751.jpg" title="Dunki" name="When his friends in Punjab struggle to clear the immigration process, an ex-soldier guides them on a risky journey to enter the UK without permission.." 
// link="https://www.imdb.com/video/vi4125082905/?playlistId=tt12844910&ref_=tt_pr_ov_vi"></Card>
//         </div>
//         <div className="col-md-4">
//         <Card imgsrc="https://assets.gadgets360cdn.com/pricee/assets/product/202206/MV5BNTFjMGVlZDQtN2M2ZS00N2UxLTgyYjItN2YzYWIyOTQyNjFiXkEyXkFqcGdeQXVyOTI3MzI4MzA._V1__1655912225.jpg?downsize=680:*" title="Jawan" name="A prison warden recruits inmates to commit outrageous crimes that shed light on corruption and injustice - and that lead him to an unexpected reunion." 
// link="https://www.imdb.com/video/vi4125082905/?playlistId=tt12844910&ref_=tt_pr_ov_vi"></Card>
//         </div>
//       </div>
//     </div> */}

 

{/* 

    </div>
 </>
 
 
 );
} */}


// ------------------------------------------------ task 3 -------------------------------------------------------------


function App() {
        const cardData = [
          {
            imgsrc: "https://images.hindustantimes.com/img/2023/01/25/550x309/pathaan_movie_review_1674631292696_1674631292838_1674631292838.jpeg",
            title: "Pathan",
            name: "An Indian agent races against a doomsday clock as a ruthless mercenary, with a bitter vendetta, mounts an apocalyptic attack against the country.",
            link: "https://www.imdb.com/video/vi4125082905/?playlistId=tt12844910&ref_=tt_pr_ov_vi"
          },
          {
            imgsrc: "https://static.toiimg.com/thumb/msid-104912751,width-400,resizemode-4/104912751.jpg",
            title: "Dunki",
            name: "When his friends in Punjab struggle to clear the immigration process, an ex-soldier guides them on a risky journey to enter the UK without permission.",
            link: "https://www.imdb.com/video/vi4125082905/?playlistId=tt12844910&ref_=tt_pr_ov_vi"
          },
          {
            imgsrc: "https://assets.gadgets360cdn.com/pricee/assets/product/202206/MV5BNTFjMGVlZDQtN2M2ZS00N2UxLTgyYjItN2YzYWIyOTQyNjFiXkEyXkFqcGdeQXVyOTI3MzI4MzA._V1__1655912225.jpg?downsize=680:*",
            title: "Jawan",
            name: "A prison warden recruits inmates to commit outrageous crimes that shed light on corruption and injustice - and that lead him to an unexpected reunion.",
            link: "https://www.imdb.com/video/vi4125082905/?playlistId=tt12844910&ref_=tt_pr_ov_vi"
          }
        ];
      
        return (
     
          <div>
            <div className="container">
              <div className="row">
                {cardData.map((card, index) => (
                  <div className="col-md-4" key={index}>
                    <Card imgsrc={card.imgsrc} title={card.title} name={card.name} link={card.link}></Card>
                  </div>
                ))}
              </div>
            </div>
          </div>
          

        );
      }

export default App;
