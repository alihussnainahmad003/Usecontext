import React from 'react'
import { countCotext  , themeContext} from '../context'
import { useContext } from 'react'
const Home = () => {
        let num = useContext(countCotext)
        let theme = useContext(themeContext)
  return (
       <div className="main" style={theme}>
        <h1>This is <span>Home </span> Page</h1>
       </div>
  )
}

export default Home
