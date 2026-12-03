import React, { useContext } from 'react'
import { ContactDetailContext } from '../../Context/ContactDetailContext'
import { ContactContext } from '../../Context/ContactContext'
import './NewMessageForm.css'

export default function NewMessageForm() {
  const contactDetailContextValues = useContext(ContactDetailContext)
  const contactContextValues = useContext(ContactContext)
  const contact = contactDetailContextValues.contact_selected

  function manejarEnvioMensaje(event) {
    event.preventDefault()

    const form = event.target
    const contenido = form.mensaje.value

    if (contenido === '') {
      return
    }

    contactContextValues.addNewMessage(contact.id, contenido)

    form.mensaje.value = ''
  }

  return (
    <form className='chat-form' onSubmit={manejarEnvioMensaje}>
      <label htmlFor='mensaje' className='solo-lector'>Escribí un mensaje</label>
      <input
        type='text'
        id='mensaje'
        name='mensaje'
        placeholder='Escribí un mensaje'
        autoComplete='off'
      />
      <button type='submit'>Enviar</button>
    </form>
  )
}
