import React, { useContext, useState } from 'react'
import { ContactContext } from '../../Context/ContactContext'
import ContactList from '../ContactList/ContactList'
import whatsappLogo from '../../assets/whatsapp-logo.svg'
import './Sidebar.css'

export default function Sidebar() {
  //Texto que el usuario va escribiendo en el buscador (formulario controlado, clase 24)
  const [busqueda, setBusqueda] = useState('')

  //Sumamos los mensajes sin leer de todos los contactos
  const result = useContext(ContactContext)
  let total_no_leidos = 0
  for (const contact of result.contacts) {
    total_no_leidos = total_no_leidos + contact.mensajes_no_leidos
  }

  /* Se ejecuta con cada tecla que se escribe en el buscador */
  function manejarCambioBusqueda(event) {
    setBusqueda(event.target.value)
  }

  return (
    <aside className='sidebar'>
      <header className='sidebar-header'>
        <img className='sidebar-logo' src={whatsappLogo} alt='' />
        <h1 className='sidebar-titulo'>WhatsApp Web</h1>
        {/* Total de mensajes sin leer: solo si hay alguno */}
        {
          total_no_leidos > 0
          &&
          <span className='sidebar-no-leidos'>
            {total_no_leidos} sin leer
          </span>
        }
      </header>

      <div className='sidebar-buscador'>
        <label htmlFor='busqueda' className='solo-lector'>Buscar contactos por nombre</label>
        <input
          type='search'
          id='busqueda'
          name='busqueda'
          placeholder='Buscar un chat'
          value={busqueda}
          onChange={manejarCambioBusqueda}
        />
      </div>

      {/* Le pasamos el texto buscado por props para que ContactList filtre */}
      <ContactList filtroNombre={busqueda} />
    </aside>
  )
}
