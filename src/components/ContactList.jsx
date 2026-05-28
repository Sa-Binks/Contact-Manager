function ContactList({ contacts, deleteContact }) {

  return (

    <ul className="list-group">

      {contacts.map(contact => (

        <li
          key={contact.id}
          className="list-group-item d-flex justify-content-between align-items-center"
        >

          <div>

            <strong>{contact.name}</strong>

            <br />

            {contact.email}

          </div>

          <button
            className="btn btn-danger btn-sm"
            onClick={() => deleteContact(contact.id)}
          >
            Supprimer
          </button>

        </li>

      ))}

    </ul>

  )

}

export default ContactList