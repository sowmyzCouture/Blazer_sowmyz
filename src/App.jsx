import './App.css'
import { Blaz } from './components/Blaz'
import { SpeedInsights } from '@vercel/speed-insights/react'

function App() {

  return (
    <>
      <Blaz/>
      <SpeedInsights />
    </>
  )
}

export default App
