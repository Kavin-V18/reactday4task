import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Layout } from './Layout'
import Fruits from './Diffing'

function App() {


  return (
    <>
       <Layout />
       <Fruits />
    </>
  )
}


// import React, { createContext, useContext } from 'react';
// const UserContext = createContext();
// const App = () => {
//     const theme = 'dark';
//     return (
//         <UserContext.Provider value={theme}>
//             <Parent />
//         </UserContext.Provider>
//     );
// };
// const Parent = () => {
//     return <Child />;
// };
// const Child = () => {
//     return <GrandChild />;
// };
// const GrandChild = () => {
//     const theme = useContext(UserContext);
//     return <p>the theme is : {theme}</p>;
// };
export default App;


