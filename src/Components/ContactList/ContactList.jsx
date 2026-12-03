import React, { useContext } from 'react'
import { ContactContext } from '../../Context/ContactContext'
import ContactItem from '../ContactItem/ContactItem'
import './ContactList.css'

export default function ContactList(props) {


    En este caso result es igual a providerValues en ContactContext
    const result = useContext(ContactContext)

    const contacts = result.contacts


    if (contacts.length === 0) {
        return <span>No hay contactos agregados</span>
    }

    const busqueda = props.filtroNombre.toLowerCase()
    const contactosFiltrados = []
    for (const contact of contacts) {
        if (contact.nombre.toLowerCase().includes(busqueda)) {
            contactosFiltrados.push(contact)
        }
    }

    if (contactosFiltrados.length === 0) {
        return <p className='contactos-vacio'>No se encontraron chats</p>
    }

    const contactListJSX = []
    for (const contact of contactosFiltrados) {
        contactListJSX.push(
            <ContactItem key={contact.id} contact={contact} />
        )
    }

    return (
        <ul className='contactos'>
            {contactListJSX}
        </ul>
    )
}
