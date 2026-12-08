import React, { useContext, useState } from 'react'
import { Link } from 'react-router'
import Navbar from '../Components/Navbar/Navbar'
import { ContactContext } from '../Context/ContactContext'

export function LoginScreen() {
    const [formState, setFormState] = useState(null)
    const contactContextValues = useContext(ContactContext)

    function manejarInicioSesion(event) {
        event.preventDefault()

        const form = event.target
        const form_values = {
            name: form.name.value,
            password: form.password.value
        }
        setFormState(form_values)

        // Si el usuario está bien escrito, lo guardamos en el contexto
        if (form_values.name.length >= 3) {
            contactContextValues.guardarUsuario(form_values.name)
        }
    }

    return (
        <div className='pagina'>
            <Navbar />
            <main className='tarjeta-form'>
                <h1>Iniciar sesión</h1>
                <form onSubmit={manejarInicioSesion}>
                    <label htmlFor='name'>Usuario</label>
                    <input type='text' id='name' name='name' />

                    <label htmlFor='password'>Contraseña</label>
                    <input type='password' id='password' name='password' />

                    <button type='submit'>Entrar</button>
                </form>
                {
                    formState && formState.name.length < 3 && <p className='aviso-error'>El usuario es muy corto</p>
                }
                {
                    formState && formState.name.length >= 3 && <p className='aviso-ok'>¡Hola, {formState.name}! <Link to={'/'}>Ir a mis chats</Link></p>
                }
                <p>¿No tenés cuenta? <Link to={'/register'}>Registrate</Link></p>
            </main>
        </div>
    )
}
