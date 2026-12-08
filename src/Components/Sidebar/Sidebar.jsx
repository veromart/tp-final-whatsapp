import React, { useContext, useState } from 'react'
import { ContactContext } from '../../Context/ContactContext'
import ContactList from '../ContactList/ContactList'
import whatsappLogo from '../../assets/whatsapp-logo.svg'
import './Sidebar.css'

export default function Sidebar() {
  const [busqueda, setBusqueda] = useState('')

  const result = useContext(ContactContext)
  let total_no_leidos = 0
  for (const contact of result.contacts) {
    total_no_leidos = total_no_leidos + contact.mensajes_no_leidos
  }

  function manejarCambioBusqueda(event) {
    setBusqueda(event.target.value)
  }

  return (
    <aside className='sidebar'>
      <header className='sidebar-header'>
        <img className='sidebar-logo' src={whatsappLogo} alt='' />
        <h1 className='sidebar-titulo'>WhatsApp Web</h1>
        {
          total_no_leidos > 0
          &&
          <span className='sidebar-no-leidos'>
            {total_no_leidos} sin leer
          </span>
        }
      </header>
      {
        result.usuario !== ''
        &&
        <p className='sidebar-saludo'>Hola, {result.usuario}</p>
      }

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

      <ContactList filtroNombre={busqueda} />
    </aside>
  )
}
