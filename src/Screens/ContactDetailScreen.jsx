import React, { useContext } from 'react'
import { Link } from 'react-router'
import { ContactDetailContext } from '../Context/ContactDetailContext'
import Sidebar from '../Components/Sidebar/Sidebar'
import MenuLateral from '../Components/MenuLateral/MenuLateral'
import ContactHeader from '../Components/ContactHeader/ContactHeader'
import MessagesList from '../Components/MessagesList/MessagesList'
import NewMessageForm from '../Components/NewMessageForm/NewMessageForm'
import './ContactDetailScreen.css'

/* Pantalla del chat: junta los componentes de la planificacion */
export default function ContactDetailScreen() {
  const contactDetailContextValues = useContext(ContactDetailContext)
  const contact = contactDetailContextValues.contact_selected

  //Si el id de la URL no existe (ej: /contact/99)
  if (contact === null) {
    return (
      <div className='pantalla-centrada'>
        <h1>Contacto no encontrado</h1>
        <Link to={'/'}>Volver a los chats</Link>
      </div>
    )
  }

  return (
    <div className='layout'>
      <MenuLateral ocultarEnCelular={true} />

      {/* En celular la lista se esconde y se ve solo el chat */}
      <div className='layout-lista layout-lista-detalle'>
        <Sidebar />
      </div>

      <section className='chat'>
        <ContactHeader />
        <MessagesList />
        <NewMessageForm />
      </section>
    </div>
  )
}
