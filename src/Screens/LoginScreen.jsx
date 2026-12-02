import React, { useState } from 'react'
import { Link } from 'react-router'
import Navbar from '../Components/Navbar/Navbar'

export function LoginScreen() {
    //Guardamos los datos del formulario cuando se envia (formulario no controlado, clase 24)
    const [formState, setFormState] = useState(null)

    /* Toda funcion asociada a un evento recibe por parametro a event */
    function manejarInicioSesion(event) {
        //Que no se recargue la pagina
        event.preventDefault()

        //event.target es el formulario que se envio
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
