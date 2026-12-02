import React from 'react'
import { Link } from 'react-router'
import './ContactItem.css'

/*
Tarjeta de UN contacto de la lista.
Recibe por props el contacto a mostrar: <ContactItem contact={contact} />
*/
export default function ContactItem(props) {
    const contact = props.contact
    const ultimo_mensaje = contact.mensajes[contact.mensajes.length - 1].contenido

    return (
        <li>
            <Link to={'/contact/' + contact.id} className='contacto'>
                <span className='avatar' aria-hidden='true'>{contact.nombre[0]}</span>
                <span className='contacto-info'>
                    <span className='contacto-fila'>
                        <span className='contacto-nombre'>{contact.nombre}</span>
                        <span className='contacto-hora'>{contact.ultima_conexion}</span>
                    </span>
                    <span className='contacto-fila'>
                        <span className='contacto-ultimo'>{ultimo_mensaje}</span>
                        {/* Globito verde: solo si hay mensajes sin leer (como en la clase 22) */}
                        {
                            contact.mensajes_no_leidos > 0
                            &&
                            <span className='contacto-no-leidos' aria-label={contact.mensajes_no_leidos + ' sin leer'}>
                                {contact.mensajes_no_leidos}
                            </span>
                        }
                    </span>
                </span>
            </Link>
        </li>
    )
}
