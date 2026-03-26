import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div id='main'>
        <div id='inner'>
          <div id='pic'>
            <img src="./public/pro img.jpg" id='proPic'/>
          </div>
          <div id='name'>
            <h3>Sanjay <br/> Bairagi</h3>
          </div>
          <div id='roal'>
            <p>
              Student
            </p>
          </div>
          <div id='ffp'>
            <h5>Following <br/> 1k</h5>
            <h5>Follower <br/> 8k</h5>
            <h5>Posts <br/> 500</h5>
          </div>
          <div id='buttons'>
            <button type='button'>Send Message</button>
            <button type='button'>Follow Request</button>  
          </div>
        </div>
      </div>
    </>
  )
}

export default App
