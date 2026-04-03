import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Post } from './Post'
import ClassCard from './PostClass'

function App() {

  return (
    <>
       <Post />
       <ClassCard /> 
    </>
  )
}

export default App
