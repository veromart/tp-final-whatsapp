import React, { useContext } from 'react'
import { ContactDetailContext } from '../../Context/ContactDetailContext'
import Message from '../Message/Message'
import './MessagesList.css'

export default function MessagesList() {
  const contactDetailContextValues = useContext(ContactDetailContext)
  const contact = contactDetailContextValues.contact_selected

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
