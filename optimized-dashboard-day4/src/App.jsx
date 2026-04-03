import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import React,{lazy,Suspense} from "react"
import Logger from './Logger'
import Dashboard from './Dashboard'
import Analytics from './Analytics'

  const Reports=lazy(()=> import("./Reports"))

  const DashBoard=Logger(Dashboard)

   function App(){

     return(
       <>
          <Suspense fallback={ <div>Loading content....</div>}>
               <Reports />
          </Suspense>

          <Analytics />
          <DashBoard />

        </>
     )
   }

export default App
