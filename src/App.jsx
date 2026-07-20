import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import Hero from './Components/Hero/Hero'
import Progrmas from './Components/Programs/Progrmas'
import Title from './Components/Title/Title'

const App = () => {
  return(
    <div>
      <Navbar/>
      <Hero/>
      <div className="container">
        <Title subTitle = 'Our PROGRAM' title = 'What We Offer'/>
        <Progrmas/></div>
    </div>
  )
}

export default App