import { useState } from 'react'
import './App.css'
import Main from '../components/Main.jsx'
import Lista, { articoli as articoliIniziali } from '../components/Lista.jsx'

const App = () => {
  const [open, setOpen] = useState('');
  const [input, setInput] = useState('');
  const [newGame, setNewGame] = useState(articoliIniziali)

  const Receive = e => {
    setOpen(e);
  }

  return (
    <>
      <Lista items={newGame} />

      <Main onReceiveChange={Receive}></Main>

      <form onSubmit={event => { event.preventDefault(); setNewGame(newGame.concat({id: Date.now(), title: input}))}}>

        <input type="text" value={input} placeholder='Aggiungi un gioco' onChange={e => setInput(e.target.value)} />
        <button>Aggiungi</button>

      </form>
    </>
  )

}

export default App;