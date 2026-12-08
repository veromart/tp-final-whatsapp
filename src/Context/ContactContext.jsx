import { createContext, useState } from "react"
import { initialContactState } from "../data/contactData"

//Creamos el contexto
export const ContactContext = createContext()

// Si hay contactos guardados en localStorage, usamos esos.
// Si no, arrancamos con los de contactData.js
function obtenerContactosIniciales() {
    const contactosGuardados = localStorage.getItem('contacts')
    if (contactosGuardados !== null) {
        return JSON.parse(contactosGuardados)
    }
    return initialContactState
}



export function ContactContextProvider(props) {
    console.log("Contexto de contactos general activado")
    const [contacts, setContacts] = useState(obtenerContactosIniciales())
    // El usuario que se registró o inició sesión (empieza vacío)
    const [usuario, setUsuario] = useState('')


    // Actualiza el estado Y lo guarda en localStorage (el "guardar partida")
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

    // Pone en 0 los mensajes sin leer del contacto que abrimos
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

    // Agrega a la lista a la persona que se registra
    function addNewContact(nombre) {
        // Si ya hay un contacto con ese nombre, no lo repetimos
        for (const contact of contacts) {
            if (contact.nombre.toLowerCase() === nombre.toLowerCase()) {
                return
            }
        }

        const nuevoContacto = {
            nombre: nombre,
            mensajes_no_leidos: 1,
            id: contacts.length + 1,
            ultima_conexion: 'Ahora',
            estado: 'Hola! Estoy usando WhatsApp',
            mensajes: [
                {
                    id: 1,
                    autor: nombre,
                    contenido: 'Hola! Me acabo de registrar',
                    estado: 'VISTO',
                    fecha: 'Ahora'
                }
            ]
        }

        const clonedContacts = [...contacts]
        clonedContacts.push(nuevoContacto)
        actualizarContactos(clonedContacts)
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
