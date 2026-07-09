// App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MovieList from './movielist';
import Moviedetail from './moviedetails';
import MovieListA from './movielistA';
import Addmovie from './addmovie';
import EditMovie from './editA';
import LoginForm from './login'

function App() {
  return (
    
      <div className=''>
        <Routes>
          <Route path="/movie" element={<MovieList />} />
          <Route path="/movie/:id" element={<Moviedetail />} />

          <Route path="/admin" element={<MovieListA />} />
          <Route path="/" element={<LoginForm/>} />
          
          <Route path="/addmovie" element={<Addmovie />} />
          <Route path="/movie/edit/:id" element={<EditMovie />} />
          {/* Add more routes if needed */}
          {/* <Route path="/other-route" element={<OtherComponent />} /> */}
        </Routes>
      </div>
    
  );
}

export default App;



 
// const [movie,setMovie]=useState([]);
// useEffect(()=>{
// fetch("https://66051af12ca9478ea17f53a8.mockapi.io/movie/1")
// .then((data) => data.json())

// .then((movieList)=>setMovie(movieList));
// },[]
// );
// // .then((movieList) => {
// //     console.log(movieList);
// // })},[]);
// return (
//   <div className="App">
 
//     <div className="container">
//       <div className="row">
        
//           <div className="col-md-4" >
//             <Card
//             id={movie.id}
//               imgsrc={movie.imgsrc}
//               title={movie.title}
//               name={movie.name}
//               link={movie.link}
//             />
//           </div>
     
//       </div>
//     </div>
//   </div>
// );
// }
