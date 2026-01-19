import { useState } from 'react'
import './App.css'
import Header from './Components/Header'
import RecipeApp from './Components/RecipeApp'
import Footer from './Components/Footer'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from './Components/Login'
import SignUp from './Components/SignUp'


function App() {

  const [search, setSearch] = useState("");

  return (
    <div>
      {/* Common Header */}
      <Header search={search} setSearch={setSearch} />

       {/* Page Routes */}
      <Routes>
          <Route path="/" element={ <RecipeApp search={search} /> } /> 
          <Route path="/login" element={<Login />} /> 
          <Route path="/signup" element={<SignUp />} /> 
     </Routes>

     {/* Common Footer */}
     <Footer /> 
    </div>
  )
}
export default App
