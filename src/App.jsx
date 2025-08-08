import { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Homepage from './Components/homepage'
import About from './Components/about'
import Navbars from './Components/navbar'


function App() {
    const [input, setInput] = useState("");

  return (
    <>
      <BrowserRouter>
      <Routes>

          <Route path='/' element={<Homepage/>}/>
          <Route path='/about/:index' element={<About />} />

          <Route path='/navbar' element={<Navbars/>} />

      </Routes>
      </BrowserRouter>


    </>
  )
}

export default App
