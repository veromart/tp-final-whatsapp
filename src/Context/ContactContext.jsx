import { createContext, useState } from "react"
import { initialContactState } from "../data/contactData"

//Creamos el contexto
export const ContactContext = createContext()


//Este contexto provee la lista de contactos

//Creamos el componente proveedor de contexto
export function ContactContextProvider(props) {
    console.log("Contexto de contactos general activado")
    const [contacts, setContacts] = useState(initialContactState)


    //Busca un contacto por su id (el id llega como texto desde la URL)
    function getContactById(contact_id) {
        for (const contact of contacts) {
            if (Number(contact.id) === Number(contact_id)) {
                return contact
            }
        }
        return null
    }

    //Agrega un mensaje nuevo al contacto indicado
    function addNewMessage(contact_id, contenido) {
        //Clonamos la lista de contactos para no violar la regla de inmutabilidad
        const clonedContacts = []

        for (const contact of contacts) {
            if (Number(contact.id) === Number(contact_id)) {
                //Clonamos el contacto y su lista de mensajes
                const clonedContact = { ...contact }
                const clonedMensajes = [...contact.mensajes]

                //Agregamos el mensaje nuevo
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

        //Guardamos la lista clonada como nuevo valor del estado
        setContacts(clonedContacts)
    }

    //Este providerValues es el objeto que retorna mi contexto cuando se lo quiera consumir
    const providerValues = {
        contacts: contacts,
        getContactById: getContactById,
        addNewMessage: addNewMessage
    }
    return (
        <ContactContext.Provider
            value={providerValues}
        >
            {props.children}
        </ContactContext.Provider>
    )
}
