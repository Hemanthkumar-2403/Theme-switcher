



import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
const[color,setcolor]=useState(true)
function changecolor(){
  setcolor(!color)

}


  return (
    <>
<h1> Color Switcher</h1>
<div onClick={changecolor}
style={{background :color ? 'red' : 'blue',height:'400px',width:'500px' }}



>  </div>
      
  </>
  )
}


export default App

