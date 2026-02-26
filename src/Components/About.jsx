import React from 'react'
import { countCotext  , themeContext} from '../context'
import { useContext } from 'react'
const About = () => {
        let num = useContext(countCotext)
        let theme = useContext(themeContext)
  return (
       <div className="main" style={theme}>
        <h1>This is <span>About </span> Page</h1>
       </div>
  )
}

export default About
