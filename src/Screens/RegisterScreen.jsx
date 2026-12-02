import React, { useState } from 'react'
import { Link } from 'react-router'
import Navbar from '../Components/Navbar/Navbar'

export default function RegisterScreen() {
    //Guardamos los datos del formulario cuando se envia (formulario no controlado, clase 24)
    const [formState, setFormState] = useState(null)

    /* Toda funcion asociada a un evento recibe por parametro a event */
    function manejarRegistro(event) {
        //Que no se recargue la pagina
        event.preventDefault()

        const form = event.target
        const form_values = {
            name: form.name.value,
            email: form.email.value
        }
        setFormState(form_values)
    }

    return (
        <div className='pagina'>
            <Navbar />
            <main className='tarjeta-form'>
                <h1>Crear cuenta</h1>
                <form onSubmit={manejarRegistro}>
                    <label htmlFor='name'>Nombre</label>
                    <input type='text' id='name' name='name' />

                    <label htmlFor='email'>Email</label>
                    <input type='email' id='email' name='email' />

                    <button type='submit'>Registrarme</button>
                </form>
                {
                    formState && formState.name === '' && <p className='aviso-error'>Escribí tu nombre</p>
                }
                {
                    formState && formState.name !== '' && <p className='aviso-ok'>¡Listo, {formState.name}! <Link to={'/'}>Ir a mis chats</Link></p>
                }
                <p>¿Ya tenés cuenta? <Link to={'/login'}>Iniciá sesión</Link></p>
            </main>
        </div>
    )
}
