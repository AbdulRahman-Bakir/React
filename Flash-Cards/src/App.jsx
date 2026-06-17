import './App.css'
import Card from './components/Card'
import cards from "./data"
import { useState } from 'react'

function App(){
  const [index, setIndex] = useState(0);
  const goNext= () => setIndex((i) => (i + 1) % cards.length)
  const goPrev= () => setIndex((i) => (i - 1 + cards.length)% cards.length)
  const progress = ((index + 1) / cards.length) * 100
  const current = cards[index]
  return(
    <div className="app">
      <h1>Flashcards</h1>
      <div className="progress-track">
        <div className="progress-fill" style={{width:`${progress}%`}}></div>
      </div>
      <Card key={current.id} question={current.question} answer={current.answer}/>
      <div className="controls">
        <button onClick={goPrev}>Prev</button>
        <span>{index + 1} / {cards.length } </span>
        <button onClick={goNext}>Next</button>
      </div> 
    </div>
  )
}
export default App