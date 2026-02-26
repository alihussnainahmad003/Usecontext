import React, { useState } from 'react'
import Home from './Components/Home'
import About from './Components/About'
import Help from './Components/Help'
import { countCotext ,themeContext } from './context'
const App = () => {
  let lm = {
    color : 'black',
    backgroundColor : 'white'
  }
  let dm = {
    color : 'white',
    backgroundColor : 'black'
  }
  let [theme , setTheme] = useState(lm)
  let [count , setCount] = useState(0)

  const inc=()=>{
    setCount(count +  1)
  }
  const mood=()=>{
    if(theme.backgroundColor === 'black'){
      setTheme(lm)
    }
    else{
      setTheme(dm)
    }

  }
  return (

   <>
  <countCotext.Provider value={count}>
 <themeContext.Provider value={theme}>

   <div className="main" style={theme}>
    <button onClick={inc}>Count : {count}</button>
    <button onClick={mood} >Theme</button>
   </div>
   
    <Home/>
    <About/>
    <Help/>
   
 </themeContext.Provider>

  </countCotext.Provider>
   </>
  )
}

export default App
