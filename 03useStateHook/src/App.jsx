

import { useState } from 'react'
import './App.css'

function App() {
  const [celsius, setCelsius] = useState("")
  const [farenheit, setFarenheit] = useState("")
  const changeTemperature = () =>{
    if (celsius>0) {
      const tempInFarenheit = (1.8*Number(celsius)) + 32;
      setFarenheit(tempInFarenheit.toFixed(2));
    }
    
  }

  return (
    <>
    <div class="temperatureConvert">
      <input class='celsiusValue' type="text" value={celsius} onChange={(e) => setCelsius(e.target.value)} placeholder="Enter °C" />
      <button onClick={changeTemperature} >Convert to Farenheit</button>
    </div>
      
      <div>
        The temperature in Farenhiet is {farenheit}.
      </div>
    </>
  )
}

export default App
