import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

class Cat {
  constructor(name, age) {
    this.name = name;
    this.age = age;
    this.isHappy = true;
  }
  say() {
    return `Мяу, мене звати ${this.name}, мені ${this.age} років.`;
  }

  purr() {
    if (this.isHappy === true) {
      return `Муррррррррррррр`;
    }
    else {
      return `Я сплю`;
    }
  }

}

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Hello world</h1>
    </>
  )
}

export default App
