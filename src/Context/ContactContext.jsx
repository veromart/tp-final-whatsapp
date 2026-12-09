import { createContext, useState } from "react"
import { initialContactState } from "../data/contactData"

export const ContactContext = createContext()

function obtenerContactosIniciales() {
    const contactosGuardados = localStorage.getItem('contacts')
    if (contactosGuardados !== null) {
        return JSON.parse(contactosGuardados)
    }
    return initialContactState
}

export function ContactContextProvider(props) {
    const [contacts, setContacts] = useState(obtenerContactosIniciales())
    const [usuario, setUsuario] = useState('')

    function actualizarContactos(nuevosContactos) {
        setContacts(nuevosContactos)
        localStorage.setItem('contacts', JSON.stringify(nuevosContactos))
    }

    function getContactById(contact_id) {
        for (const contact of contacts) {
            if (Number(contact.id) === Number(contact_id)) {
                return contact
            }
        }
        return null
    }

    function addNewMessage(contact_id, contenido) {
        const clonedContacts = []

        for (const contact of contacts) {
            if (Number(contact.id) === Number(contact_id)) {
                const clonedContact = { ...contact }
                const clonedMensajes = [...contact.mensajes]

                clonedMensajes.push({
                    id: contact.mensajes.length + 1,
                    autor: 'YO',
                    contenido: contenido,
                    estado: 'ENVIADO',
                    fecha: 'Ahora'
                })
                clonedContact.mensajes = clonedMensajes
                clonedContacts.push(clonedContact)
            }
            else {
                clonedContacts.push(contact)
            }
        }

        actualizarContactos(clonedContacts)
    }

    function markAsRead(contact_id) {
        const clonedContacts = []

        for (const contact of contacts) {
            if (Number(contact.id) === Number(contact_id)) {
                const clonedContact = { ...contact }
                clonedContact.mensajes_no_leidos = 0
                clonedContacts.push(clonedContact)
            }
            else {
                clonedContacts.push(contact)
            }
        }

        actualizarContactos(clonedContacts)
    }

    function addNewContact(nombre) {
        for (const contact of contacts) {
            if (contact.nombre.toLowerCase() === nombre.toLowerCase()) {
                return null
            }
        }

        let mayor_id = 0
        for (const contact of contacts) {
            if (Number(contact.id) > mayor_id) {
                mayor_id = Number(contact.id)
            }
        }

        const nuevoContacto = {
            nombre: nombre,
            mensajes_no_leidos: 0,
            id: mayor_id + 1,
            ultima_conexion: 'Ahora',
            estado: 'Hola! Estoy usando WhatsApp',
            mensajes: []
        }

        const clonedContacts = [...contacts]
        clonedContacts.push(nuevoContacto)
        actualizarContactos(clonedContacts)
        return nuevoContacto
    }

    function guardarUsuario(nombre) {
        setUsuario(nombre)
    }

    const providerValues = {
        contacts: contacts,
        getContactById: getContactById,
        addNewMessage: addNewMessage,
        markAsRead: markAsRead,
        addNewContact: addNewContact,
        usuario: usuario,
        guardarUsuario: guardarUsuario
    }
    return (
        <ContactContext.Provider
            value={providerValues}
        >
            {props.children}
        </ContactContext.Provider>
    )
}
