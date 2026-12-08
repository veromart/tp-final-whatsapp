import React, { useContext, useState } from 'react'
import { Link } from 'react-router'
import Navbar from '../Components/Navbar/Navbar'
import { ContactContext } from '../Context/ContactContext'

export default function RegisterScreen() {
    const [formState, setFormState] = useState(null)
    const contactContextValues = useContext(ContactContext)

    function manejarRegistro(event) {
        event.preventDefault()

        const form = event.target
        const form_values = {
            name: form.name.value,
            password: form.password.value
        }
        setFormState(form_values)

        // Si el usuario está bien escrito, lo guardamos en el contexto
        if (form_values.name !== '') {
            contactContextValues.guardarUsuario(form_values.name)
            contactContextValues.addNewContact(form_values.name)
        }
    }

    return (
        <div className='pagina'>
            <Navbar />
            <main className='tarjeta-form'>
                <h1>Crear cuenta</h1>
                <form onSubmit={manejarRegistro}>
                    <label htmlFor='name'>Usuario</label>
                    <input type='text' id='name' name='name' />

                    <label htmlFor='password'>Contraseña</label>
                    <input type='password' id='password' name='password' />

                    <button type='submit'>Registrarme</button>
                </form>
                {
                    formState && formState.name === '' && <p className='aviso-error'>Escribí tu usuario</p>
                }
                {
                    formState && formState.name !== '' && <p className='aviso-ok'>¡Listo, {formState.name}! <Link to={'/'}>Ir a mis chats</Link></p>
                }
                <p>¿Ya tenés cuenta? <Link to={'/login'}>Iniciá sesión</Link></p>
            </main>
        </div>
    )
}
