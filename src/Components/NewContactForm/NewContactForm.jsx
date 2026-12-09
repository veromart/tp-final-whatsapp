import React, { useContext, useState } from 'react'
import { Navigate } from 'react-router'
import { ContactContext } from '../../Context/ContactContext'
import './NewContactForm.css'

export default function NewContactForm() {
  const contactContextValues = useContext(ContactContext)
  const [resultado, setResultado] = useState(null)

  function manejarNuevoContacto(event) {
    event.preventDefault()

    const form = event.target
    const nombre = form.nombre.value.trim()

    if (nombre === '') {
      return
    }

    const contacto_nuevo = contactContextValues.addNewContact(nombre)
    setResultado({ nombre: nombre, contacto: contacto_nuevo })

    form.nombre.value = ''
  }

  if (resultado && resultado.contacto !== null) {
    return <Navigate to={'/contact/' + resultado.contacto.id} />
  }

  return (
    <div className='contacto-tarjeta'>
      <h2>Nuevo contacto</h2>
      <form className='contacto-form' onSubmit={manejarNuevoContacto}>
        <label htmlFor='nombre'>Nombre</label>
        <input
          type='text'
          id='nombre'
          name='nombre'
          autoComplete='off'
        />
        <button type='submit'>Agregar</button>
      </form>
      {
        resultado && resultado.contacto === null
        &&
        <p className='aviso-error'>Ya tenés un contacto llamado {resultado.nombre}</p>
      }
    </div>
  )
}
