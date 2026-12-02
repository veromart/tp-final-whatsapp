import React, { useContext } from 'react'
import { ContactContext } from '../../Context/ContactContext'
import ContactItem from '../ContactItem/ContactItem'
import './ContactList.css'

export default function ContactList(props) {

    /*
    Cuando consumimos el contexto mediante useContext(Context)
    la funcion nos retornara el "value" prop del <Context.Provider></.Provider>

    En este caso result es igual a providerValues en ContactContext
    */
    //Consumimos el estado global de ContactContext
    const result = useContext(ContactContext)

    //Utilizamos especificamente la lista de contactos
    const contacts = result.contacts


    //Si la lista de contactos esta vacia dar x mensaje
    if (contacts.length === 0) {
        return <span>No hay contactos agregados</span>
    }

    //Filtramos por nombre lo que se escribio en el buscador (includes y toLowerCase, clase 16)
    const busqueda = props.filtroNombre.toLowerCase()
    const contactosFiltrados = []
    for (const contact of contacts) {
        if (contact.nombre.toLowerCase().includes(busqueda)) {
            contactosFiltrados.push(contact)
        }
    }

    //Si ninguno coincide con la busqueda
    if (contactosFiltrados.length === 0) {
        return <p className='contactos-vacio'>No se encontraron chats</p>
    }

    //SINO
    //Generamos una lista de tarjetas: un componente ContactItem por cada contacto
    const contactListJSX = []
    for (const contact of contactosFiltrados) {
        contactListJSX.push(
            //Usamos el id del contacto como clave unica de cada tarjeta (React pide esto)
            <ContactItem key={contact.id} contact={contact} />
        )
    }

    //Renderizamos
    return (
        <ul className='contactos'>
            {contactListJSX}
        </ul>
    )
}
