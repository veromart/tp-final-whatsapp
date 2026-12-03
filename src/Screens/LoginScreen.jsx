import React, { useState } from 'react'
import { Link } from 'react-router'
import Navbar from '../Components/Navbar/Navbar'

export function LoginScreen() {
    const [formState, setFormState] = useState(null)

    function manejarInicioSesion(event) {
        event.preventDefault()

        const form = event.target
        const form_values = {
            email: form.email.value,
            password: form.password.value
        }
        setFormState(form_values)
    }

    return (
        <div className='pagina'>
            <Navbar />
            <main className='tarjeta-form'>
                <h1>Iniciar sesión</h1>
                <form onSubmit={manejarInicioSesion}>
                    <label htmlFor='email'>Email</label>
                    <input type='email' id='email' name='email' />

                    <label htmlFor='password'>Contraseña</label>
                    <input type='password' id='password' name='password' />

                    <button type='submit'>Entrar</button>
                </form>
                {
                    formState && formState.email.length < 3 && <p className='aviso-error'>El email es muy chico</p>
                }
                {
                    formState && formState.email.length >= 3 && <p className='aviso-ok'>¡Hola, {formState.email}! <Link to={'/'}>Ir a mis chats</Link></p>
                }
                <p>¿No tenés cuenta? <Link to={'/register'}>Registrate</Link></p>
            </main>
        </div>
    )
}
