import React from 'react'
import './Message.css'

/*
Burbuja de UN mensaje.
Recibe por props el mensaje a mostrar: <Message mensaje={mensaje} />
*/
export default function Message(props) {
  const mensaje = props.mensaje

  //Mis mensajes van a la derecha y en verde, con sus tildes
  let clase_burbuja = 'burbuja'
  let tilde = ''
  let clase_tilde = 'tilde'
  if (mensaje.autor === 'YO') {
    clase_burbuja = 'burbuja burbuja-yo'

    if (mensaje.estado === 'VISTO') {
      tilde = '✓✓'
      clase_tilde = 'tilde tilde-visto'
    }
    else if (mensaje.estado === 'RECIBIDO') {
      tilde = '✓✓'
    }
    else {
      tilde = '✓'
    }
  }

  return (
    <div className={clase_burbuja}>
      <p className='burbuja-texto'>{mensaje.contenido}</p>
      <span className='burbuja-datos'>
        {mensaje.fecha} <span className={clase_tilde} aria-hidden='true'>{tilde}</span>
        <span className='solo-lector'>{mensaje.estado}</span>
      </span>
    </div>
  )
}
