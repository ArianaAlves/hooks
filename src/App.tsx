import { useState } from 'react'
import './App.css'
import Interval from './components/Interval'
import Timer from './components/Timer'
import useToggle from './hooks/use-toggle'

function App() {
  const {value, toggle} = useToggle()

  return (
    <>
      <Timer />
      {value && <Interval />}
      <button
        onClick={toggle}
      >{value ? 'Fechar intervalo' : 'Abrir interval'}</button>
    </>
  )
}

export default App
