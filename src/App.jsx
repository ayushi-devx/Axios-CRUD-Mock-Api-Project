import { Link, Route, Routes } from "react-router-dom"
import Home from "./Component/Home"
import About from "./Component/About"
import Edit from "./Component/Edit"

import FetchAll from "./FetchAll"
import Service from "./Component/Service"


function App() {
 
  return (
    <>
    <Link to="/">Home</Link>
    <Link to="/about">About</Link>
    <Link to="/service">Add new record</Link>
    <Link to="/fetch">Fetch</Link>

    <Routes>
     <Route path='/' element={<Home/>}/>
     <Route path='/about' element={<About/>}/>
      <Route path='/service' element={<Service/>}/>
       <Route path='/fetch' element={<FetchAll/>}/>
     <Route path='/edit/:id' element={<Edit/>}/>
     </Routes>
    
    
    


   


   
      
        
    </>
  )
}

export default App;
