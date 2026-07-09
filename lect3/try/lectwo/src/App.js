
// import './App.css';

// import Card from './netflix';
// import EmployeeSalary from './salary';
// import User from './user';





// function App() {



// const moviedata=[
//   {imgsrc:"https://images.hindustantimes.com/img/2023/01/25/550x309/pathaan_movie_review_1674631292696_1674631292838_1674631292838.jpeg" ,title:"Pathan" ,content:"An Indian agent races against a doomsday clock as a ruthless mercenary, with a bitter vendetta, mounts an apocalyptic attack against the country.", link:"https://www.imdb.com/video/vi4125082905/?playlistId=tt12844910&ref_=tt_pr_ov_vi" 
//   },
//   {imgsrc:"https://images.hindustantimes.com/img/2023/01/25/550x309/pathaan_movie_review_1674631292696_1674631292838_1674631292838.jpeg" ,title:"Pathan" ,content:"An Indian agent races against a doomsday clock as a ruthless mercenary, with a bitter vendetta, mounts an apocalyptic attack against the country.", link:"https://www.imdb.com/video/vi4125082905/?playlistId=tt12844910&ref_=tt_pr_ov_vi" 
// },
// {imgsrc:"https://images.hindustantimes.com/img/2023/01/25/550x309/pathaan_movie_review_1674631292696_1674631292838_1674631292838.jpeg" ,title:"Pathan" ,content:"An Indian agent races against a doomsday clock as a ruthless mercenary, with a bitter vendetta, mounts an apocalyptic attack against the country.", link:"https://www.imdb.com/video/vi4125082905/?playlistId=tt12844910&ref_=tt_pr_ov_vi" 
// },
// {imgsrc:"https://images.hindustantimes.com/img/2023/01/25/550x309/pathaan_movie_review_1674631292696_1674631292838_1674631292838.jpeg" ,title:"Pathan" ,content:"An Indian agent races against a doomsday clock as a ruthless mercenary, with a bitter vendetta, mounts an apocalyptic attack against the country.", link:"https://www.imdb.com/video/vi4125082905/?playlistId=tt12844910&ref_=tt_pr_ov_vi" 
// },
// {imgsrc:"https://images.hindustantimes.com/img/2023/01/25/550x309/pathaan_movie_review_1674631292696_1674631292838_1674631292838.jpeg" ,title:"Pathan" ,content:"An Indian agent races against a doomsday clock as a ruthless mercenary, with a bitter vendetta, mounts an apocalyptic attack against the country.", link:"https://www.imdb.com/video/vi4125082905/?playlistId=tt12844910&ref_=tt_pr_ov_vi" 
// },

// ]



//   return(


// <div>
//             <div className="container">
//               <div className="row">
//                 {moviedata.map((moviedata, index) => (
//                   <div className="col-md-4" key={index}>
//                     <Card imgsrc={moviedata.imgsrc} title={moviedata.title} name={moviedata.name} link={moviedata.link} content={moviedata.content}>👍</Card>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
          

//           );}
 
// export default App;



import React, { useState } from 'react';
import LoginForm from './login';
import WelcomePage from './welcom';
import LoginFor from './modallogin';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userData, setUserData] = useState({});

  const handleLogin = (data) => {

    setUserData(data);
    setIsLoggedIn(true);
  };

  return (
    <div>
      {isLoggedIn ? (
        <WelcomePage username={userData.username} />
      ) : (
        <LoginForm onLogin={handleLogin} />
      )}
    </div>
  );
}

export default App;
