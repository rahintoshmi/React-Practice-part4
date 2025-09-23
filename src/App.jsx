import { Suspense } from 'react'
import './App.css'
import Bottles from './components/Bottles/Bottles'

const bottles = fetch('./bootles.json').then(res => res.json())
function App() {
  return (
    <>
      <h2>Buy water bottle</h2>
      <Suspense fallback={<h3>Loading...</h3>}>
        <Bottles bottles={bottles}></Bottles>
      </Suspense>
    </>
  )
}

export default App
