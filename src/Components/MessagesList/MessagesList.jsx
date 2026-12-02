import React, { useContext } from 'react'
import { ContactDetailContext } from '../../Context/ContactDetailContext'
import Message from '../Message/Message'
import './MessagesList.css'

/* Lista de mensajes del contacto elegido */
export default function MessagesList() {
  const contactDetailContextValues = useContext(ContactDetailContext)
  const contact = contactDetailContextValues.contact_selected

  //Un componente Message por cada mensaje (la lista en plural, cada uno en singular)
  const mensajesJSX = []
  for (const mensaje of contact.mensajes) {
    mensajesJSX.push(
      <Message key={mensaje.id} mensaje={mensaje} />
    )
  }

  return (
    <main className='chat-mensajes'>
      {mensajesJSX}
    </main>
  )
}
