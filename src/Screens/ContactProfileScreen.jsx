import React, { useContext } from 'react'
import { Link } from 'react-router'
import { ContactDetailContext } from '../Context/ContactDetailContext'
import './ContactProfileScreen.css'

/* Pantalla con los datos del contacto (ruta /contact/:contact_id/profile) */
export default function ContactProfileScreen() {
  const contactDetailContextValues = useContext(ContactDetailContext)
  const contact = contactDetailContextValues.contact_selected

  if (contact === null) {
    return (
      <div className='pantalla-centrada'>
        <h1>Contacto no encontrado</h1>
        <Link to={'/'}>Volver a los chats</Link>
      </div>
    )
  }

  return (
    <div className='perfil'>
      <header className='perfil-header'>
        <Link to={'/contact/' + contact.id} className='perfil-volver'>← Volver al chat</Link>
        <h1>Info. del contacto</h1>
      </header>

      <main className='perfil-tarjeta'>
        <span className='avatar avatar-grande' aria-hidden='true'>{contact.nombre[0]}</span>
        <h2>{contact.nombre}</h2>
        <p className='perfil-conexion'>Últ. conexión: {contact.ultima_conexion}</p>

        <h3>Info.</h3>
        <p className='perfil-estado'>{contact.estado}</p>

        <h3>Mensajes</h3>
        <p>{contact.mensajes.length} mensajes en este chat</p>
      </main>
    </div>
  )
}
