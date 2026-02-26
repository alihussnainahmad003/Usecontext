import React from 'react'
import { countCotext  , themeContext} from '../context'
import { useContext } from 'react'
const Help = () => {

    let num = useContext(countCotext)
    let theme = useContext(themeContext)
  return (
       <div className="main" style={theme}>
        <h1>This is <span>Help </span> Page</h1>
        <h1>Count : {num}</h1>
       </div>
  )
}

export default Help
