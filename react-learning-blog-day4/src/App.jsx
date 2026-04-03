import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
// import './App.css' 
import { Navbar } from './Navbar'
import { Article } from './Article'


function App() {
    return(
      <>
             <h1>Learn React</h1>
             <Navbar />
             <Article />
                {/* <Parent /> */}

       </>
    )       
  
}

  //  export function Parent(){
  //       const [value,setValue]=useState(3)
  //       console.log(value)
          
  //        return(
  //            <>
  //               <Child value={value} />
  //             </>
  //        )
           
  //  }

  //   function Child(props){
  //            return(
  //               <>
  //                  <p>{props.value}</p>
  //                </>
  //            )
  //   }
export default App
