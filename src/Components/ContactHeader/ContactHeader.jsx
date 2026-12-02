import React, { useContext } from 'react'
import { Link } from 'react-router'
import { ContactDetailContext } from '../../Context/ContactDetailContext'
import './ContactHeader.css'

/* Cabecera del chat ("Perfil" en la planificacion): foto, nombre y ultima conexion */
export default function ContactHeader() {
  const contactDetailContextValues = useContext(ContactDetailContext)
  const contact = contactDetailContextValues.contact_selected

  return (
    <header className='chat-header'>
      <Link to={'/'} className='chat-volver'>← Chats</Link>
      <Link to={'/contact/' + contact.id + '/profile'} className='chat-contacto'>
        <span className='avatar' aria-hidden='true'>{contact.nombre[0]}</span>
        <span>
          <span className='chat-nombre'>{contact.nombre}</span>
          <span className='chat-conexion'>Últ. conexión: {contact.ultima_conexion}</span>
        </span>
      </Link>
    </header>
  )
}
