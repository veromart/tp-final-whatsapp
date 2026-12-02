import React, { useContext } from 'react'
import { ContactDetailContext } from '../../Context/ContactDetailContext'
import { ContactContext } from '../../Context/ContactContext'
import './NewMessageForm.css'

/* Formulario para mandar un mensaje nuevo al contacto elegido */
export default function NewMessageForm() {
  //Caja chica: el contacto elegido segun la URL
  const contactDetailContextValues = useContext(ContactDetailContext)
  //Caja general: la funcion para agregar mensajes
  const contactContextValues = useContext(ContactContext)
  const contact = contactDetailContextValues.contact_selected

  /* Toda funcion asociada a un evento recibe por parametro a event */
  function manejarEnvioMensaje(event) {
    //Que no se recargue la pagina
    event.preventDefault()

    //event.target es el formulario que se envio
    const form = event.target
    const contenido = form.mensaje.value

    //Si no escribio nada, no hacemos nada
    if (contenido === '') {
      return
    }

    //Le pedimos al contexto que agregue el mensaje
    contactContextValues.addNewMessage(contact.id, contenido)

    //Vaciamos el input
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
