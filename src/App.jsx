import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Counter from './Counter'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [name, setName] = useState('hello')
  let [sirname, setSirname] = useState('sirname')

  const handleFunction=()=>{
    setName('krushna')
  }
  let sirnameChange=()=>{
    setSirname(' Deore')
  }
  return (
    <>
    <div class="headerrs">
      <h1>chnage the name after click</h1>
      <h1>name: {name}</h1>
      <h1>sirname :{sirname}</h1>
      <button id="click" onClick={handleFunction}>chnage the name</button>
      <br></br>
      <button id="click" onClick={sirnameChange}>chnage the sirname</button>
      </div>
      <Counter/>

      
    </>
  )
}

export default App
