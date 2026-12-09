import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  return(
    <div className="min-h-screenbg-purple-50 flex items-center justify-center">
      <div className="rounded-2xl bg-white p-10 shadow-lg text-center">
        <h1 className="text-4xl font-bold text-purple-600">
          Daymend🌷
        </h1>
        <p className="mt-3 text-gray-500">
          A little more organised, a little more you.
        </p>
        <button className="mt-6 rounded-xl bg-purple-500 px-6 py-3 text-white hover:bg-purple-600">
          Let's get started
        </button>
      </div>
    </div>
  )
}
export default App
