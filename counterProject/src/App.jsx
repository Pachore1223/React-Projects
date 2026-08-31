import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'



function App() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    function handleSubmit(event) {

        event.preventDefault();

        console.log(email);
        console.log(password);
    }

    return (
        <form onSubmit={handleSubmit}>

            <input
                type="email"
                value={email}
                onChange={(event) =>
                    setEmail(event.target.value)
                }
            />

            <input
                type="password"
                value={password}
                onChange={(event) =>
                    setPassword(event.target.value)
                }
            />

            <button type="submit">
                Login
            </button>

        </form>
    );
}


//    let [counter,setCounter] = useState(15)

//    const addvalue =() =>{
//      setCounter(counter+2)
//    }
//    const removeValue= ()=>{
//     setCounter(counter-1)
//    }

//   // const  addvalue =()=>{
  
//   //   setCounter(prevCounter=>prevCounter+1)
//   //     setCounter(prevCounter=>prevCounter+1)
//   //    setCounter(prevCounter=>prevCounter+1)
//   //      setCounter(prevCounter=>prevCounter+1)
//   //        setCounter(prevCounter=>prevCounter+1)
//   //      }

//   //  const removeValue =()=>{
//   //       console.log("clicked")
//   //       setCounter(counter-1)
        
//   //      }
// return (
//     <>
//     <h1>chai aur React</h1>
//     <h2>counter value :{counter}</h2>
//     <button onClick={removeValue}>addvalue{counter}</button>
//     <br/>
//     {/* <button onClick={removeValue}>removeValue:{counter}</button> */}

//     <p>foter:{counter}</p>

//           </>
//   )
// }


export default App
