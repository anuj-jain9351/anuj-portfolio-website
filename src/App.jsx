import React, { useState } from 'react'
import Navbar from './components/Navbar';
import {Routes,Route} from 'react-router-dom'
import Home from './pages/Home';
import About from './pages/About';
import Login from './pages/Login';
import Education from './pages/Education';
import Experience from './pages/Experience';
import Projects from './pages/Projects';
import TextStack from './pages/TextStack';
function App(){

  const [darkMode,setDarkMode] = useState(true);

  return (
    <div   className={`min-h-screen transition-all duration-500 ${
        darkMode ? "bg-black text-white" : "bg-white text-black"
      }`}>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode}/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/education' element={<Education/>}/>
        <Route path='/experience' element={<Experience/>}/>
        <Route path='/project' element={<Projects/>}/>
        <Route path='/textstack' element={<TextStack/>}/>
      </Routes>
      
    </div>
  )
}

export default App
