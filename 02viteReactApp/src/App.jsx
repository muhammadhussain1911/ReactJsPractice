import React from 'react'
import Card from './component/Card'

const App = () => {

  const developer = ["Hussain", "Abid"]
  return (
    <>
      <Card name= {developer[1]} age = {18} />
    </>
  )
}

export default App