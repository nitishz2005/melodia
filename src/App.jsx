import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

//pages
import Home from "./pages/Home"
import Artist from "./pages/Artist"

function App() {

  return (
    
    <BrowserRouter>
      <Routes>
        <Route index element={<Home/>}/>
        <Route path="artist/:id" element={<Artist/>}/>
      </Routes>

    </BrowserRouter>

  )
}

export default App
