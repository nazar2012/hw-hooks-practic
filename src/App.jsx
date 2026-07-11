import { useState } from 'react'
import { nanoid } from 'nanoid'
import './App.css'

function App() {
  const [contact, setContact] = useState([
    { id: 'id-1', name: 'Rosie Simpson', number: '459-12-56' },
    { id: 'id-2', name: 'Hermione Kline', number: '443-89-12' },
    { id: 'id-3', name: 'Eden Clements', number: '645-17-79' },
    { id: 'id-4', name: 'Annie Copeland', number: '227-91-26' },
  ],)
  const [name, setName] = useState("")
  const [num, setNum] = useState("")

  const handleSumbit = (e) => {
    e.preventDefault()
    const contactExists = contact.some((contacts) => contacts.name.toLowerCase() === name.toLowerCase())
    if(contactExists) {
      alert(`contact ${name} уже есть`)
    }
    const newContact = {
      name: name,
      id: nanoid(),
      number: num,
    }
    setContact([...contact, newContact])
    setName("")
    setNum("")
  }

  return (
    <>
      <form onSubmit={handleSumbit}>
        <input
          onChange={(e) => setName(e.target.value)}
          type="text"
          name="name"
          value={name}
          title="Name may contain only letters, apostrophe, dash and spaces. For example Adrian, Jacob Mercer, Charles de Batz de Castelmore d'Artagnan"
          required
        />
        <input
          onChange={(e) => setNum(e.target.value)}
          type="tel"
          value={num}
          name="number"
          title="Phone number must be digits and can contain spaces, dashes, parentheses and can start with +"
          required
        />
        <button type="submit">add contact</button>
      </form>
      <ul>{contact.map((number) => {
        return (
          <li key={number.id}>
            <p>{number.name}: {number.number}</p>
          </li>
        )
      })}</ul>
      {/* <p>{name}</p> */}
    </>
  )
}

export default App
