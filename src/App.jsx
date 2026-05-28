import { useEffect, useState } from 'react'
import ContactForm from './components/ContactForm'
import ContactList from './components/ContactList'

function App() {
  const [contacts, setContacts] = useState([])
  const [loading, setLoading] = useState(true)
  const [errorApi, setErrorApi] = useState('')

useEffect(() => {
  fetch('https://jsonplaceholder.typicode.com/users')
    .then(response => response.json())
    .then(data => {
      setContacts(data)
      setLoading(false)
    })
    .catch(() => {
      setErrorApi('Erreur lors du chargement des contacts')
      setLoading(false)
    })
}, [])

  const addContact = (newContact) => {
    setContacts([...contacts, newContact])
  }

  const deleteContact = (id) => {
    setContacts(contacts.filter(contact => contact.id !== id))
  }

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Gestionnaire de Contacts</h1>

      <ContactForm addContact={addContact} />
          {loading && (
            <div className="text-center">
              <div className="spinner-border" role="status"></div>
            </div>
          )}

          {errorApi && (
            <div className="alert alert-warning">
              {errorApi}
            </div>
          )}      

      {!loading && !errorApi && (
  <ContactList contacts={contacts} deleteContact={deleteContact} />
)}
    </div>
  )
}

export default App