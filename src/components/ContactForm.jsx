import { useState } from 'react'

function ContactForm({ addContact }) {

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {

    e.preventDefault()
    if (name === '' || email === '') {

    setError('Tous les champs sont obligatoires')

    return

}
if (!email.includes('@')) {

  setError('Email invalide')

  return

}

    const newContact = {
      id: Date.now(),
      name: name,
      email: email
    }

    addContact(newContact)

    setName('')
    setEmail('')

  }

  return (

    <div className="card mb-4">

      <div className="card-body">

        <h5 className="card-title">
          Ajouter un contact
        </h5>
        {
        error && (
            <div className="alert alert-danger">
            {error}
            </div>
        )
        }
        <form onSubmit={handleSubmit}>

          <div className="mb-3">

            <label className="form-label">
              Nom
            </label>

            <input
              type="text"
              className="form-control"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

          </div>

          <div className="mb-3">

            <label className="form-label">
              Email
            </label>

            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

          </div>

          <button
            type="submit"
            className="btn btn-primary float-end"
          >
            Ajouter
          </button>

        </form>

      </div>

    </div>

  )

}

export default ContactForm