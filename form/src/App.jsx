import { useState } from 'react'
import './App.css'
import Main from '../components/Main.jsx'
import Lista, { articoli as articoliIniziali } from '../components/Lista.jsx'

const App = () => {
  //primo esercizio 
  const [open, setOpen] = useState('');
  const [input, setInput] = useState('');
  const [newGame, setNewGame] = useState(articoliIniziali)

  const Receive = e => {
    setOpen(e);
  }

  const [formData, setFormData] = useState({
    author: '',
    title: '',
    body: '',
    public: false,

  });

  return (
    <>
      <Lista items={newGame} />

      <Main onReceiveChange={Receive}></Main>

      <form onSubmit={event => { event.preventDefault(); setNewGame(newGame.concat({ id: Date.now(), title: input })) }}>

        <input type="text" value={input} placeholder='Aggiungi un gioco' onChange={e => setInput(e.target.value)} />
        <button>Aggiungi</button>

      </form>
      <div className="container mb-3">
        <form>
          <div className="inputText">
            <input type="text"
              value={formData.author}
              placeholder='Aggiungi autore'
              onChange={e => setFormData({ ...formData, author: e.target.value })} />

            <input type="text"
              value={formData.title}
              placeholder='Aggiungi titolo'
              onChange={e => setFormData({ ...formData, title: e.target.value })} />
          

            <input type="text"
              value={formData.body}
              placeholder='Aggiungi il contenuto'
              onChange={e => setFormData({ ...formData, body: e.target.value })} />

            <input type="checkbox"
            checked={formData.public}
            onChange={e => setFormData({ ...formData, public: e.target.checked})}
               />
          </div>
        </form>

      </div>

      <div className="previewBox">
        <h4>Anteprima Post:</h4>

          <h2> {formData.title ? formData.title : "Titolo del post..."}</h2>

        <p>Scritto da: {formData.author ? formData.author : "Autore sconosciuto"}</p>

          <hr />

        <p>{formData.body ? formData.body : "Il contenuto del post apparirà qui mentre digiti..."}</p>
      </div>


    </>
  )

}

export default App;