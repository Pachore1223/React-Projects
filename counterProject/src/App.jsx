import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  


   let [counter,setCounter] = useState(15)

  const  addvalue =()=>{
  
    setCounter(prevCounter=>prevCounter+1)
      setCounter(prevCounter=>prevCounter+1)
     setCounter(prevCounter=>prevCounter+1)
       setCounter(prevCounter=>prevCounter+1)
         setCounter(prevCounter=>prevCounter+1)
       }

  //  const removeValue =()=>{
  //       console.log("clicked")
  //       setCounter(counter-1)
        
  //      }
return (
    <>
    <h1>chai aur React</h1>
    <h2>counter value :{counter}</h2>
    <button onClick={addvalue}>addvalue{counter}</button>
    <br/>
    {/* <button onClick={removeValue}>removeValue:{counter}</button> */}

    <p>foter:{counter}</p>

          </>
  )
}

export default App
