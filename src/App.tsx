import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1 className='text-white font-bold text-4xl uppercase mb-10'>Hello World</h1>
      <div className="p-8 shadow shadow-lg border-lg shadow-indigo-500 fonte text-lg rounded-lg bg-gray-600 text-white">
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Laudantium sit veritatis, voluptate maxime quas enim iure! Aut fugit qui itaque nam eum quod? Harum recusandae deleniti, asperiores labore incidunt illo fugit ab? Optio maxime ipsam eum dolorem aut earum error?</p>
      </div>
    </>
  )
}

export default App
