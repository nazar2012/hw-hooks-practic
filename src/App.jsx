import { useState, useEffect } from 'react'
import { nanoid } from 'nanoid'
import Filter from './components/Filter/Filter'
import ContactForm from './components/ContactForm/ContactForm'
import ContactList from './components/ContactList/ContactList'
import './App.css'

function App() {
  const [contact, setContact] = useState(() => {
    const parseContact = localStorage.getItem("contact")
    return parseContact ? JSON.parse(parseContact) : []
  })
  const [name, setName] = useState("")
  const [num, setNum] = useState("")
  const [filter, setFilter] = useState("")

  useEffect(() => {
    localStorage.setItem("contact", JSON.stringify(contact))
  }, [contact])

  const handleSumbit = (e) => {
    e.preventDefault()
    const contactExists = contact.some((contacts) => contacts.name.toLowerCase() === name.toLowerCase())
    if (contactExists) {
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

  const filteredContact = contact.filter((contact) => contact.name.toLowerCase().includes(filter.toLowerCase()))

  const deleteContact = (id) => {
    setContact(contact.filter((contact) => contact.id !== id))
  }

  return (
    <div className="box">
      <h1>Phonebook</h1>
      <ContactForm name={name} num={num} handleSumbit={handleSumbit} setName={setName} setNum={setNum} />
      <h2>Contacts</h2>
      <Filter filter={filter} setFilter={setFilter} />
      <ContactList contact={filteredContact} deleteContact={deleteContact}/>
    </div>
  )
}

export default App
