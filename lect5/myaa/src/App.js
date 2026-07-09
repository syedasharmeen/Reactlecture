import { Route, Routes } from 'react-router-dom';
 import './App.css';

 import Contact from './contact';
import Layout from './layout';
import UserList from './userlist';
import UserDetail from './userdetail';
import MyApp from './stylescomp';
import Car from './modulecss';

const cardData = [
  {
    imgsrc: "https://assets.gadgets360cdn.com/pricee/assets/product/202206/MV5BNTFjMGVlZDQtN2M2ZS00N2UxLTgyYjItN2YzYWIyOTQyNjFiXkEyXkFqcGdeQXVyOTI3MzI4MzA._V1__1655912225.jpg?downsize=680:*",
   
    name: "When his friends in Punjab struggle to clear the immigration process, an ex-soldier guides them on a risky journey to enter the UK without permission.",
   
  },
  {
    imgsrc: "https://static.toiimg.com/thumb/msid-104912751,width-400,resizemode-4/104912751.jpg",
   
    name: "When his friends in Punjab struggle to clear the immigration process, an ex-soldier guides them on a risky journey to enter the UK without permission.",
   
  },
  {
    imgsrc: "https://assets.gadgets360cdn.com/pricee/assets/product/202206/MV5BNTFjMGVlZDQtN2M2ZS00N2UxLTgyYjItN2YzYWIyOTQyNjFiXkEyXkFqcGdeQXVyOTI3MzI4MzA._V1__1655912225.jpg?downsize=680:*",
   
    name: "A prison warden recruits inmates to commit outrageous crimes that shed light on corruption and injustice - and that lead him to an unexpected reunion.",
  
  }
];

 function App() {

  const movie=cardData;

   return (
    
     <div className="App">
      
 
<Routes>
         <Route path='/' element={<Layout/>} />
         <Route path='contact' element={<Contact/>} />
         <Route path='movie' element={<UserList movie={movie}/>} />
         <Route path='movie/:id' element={<UserDetail movie={movie}/>} />
         <Route path='compstyle' element={<MyApp/>} />
         <Route path='module' element={<Car/>} />
         
         
       </Routes>
     </div>
   );
 }

 export default App;