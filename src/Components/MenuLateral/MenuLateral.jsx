import React from 'react'
import { Link } from 'react-router'
import './MenuLateral.css'

export default function MenuLateral(props) {
    let clase_menu = 'menu'
    if (props.ocultarEnCelular === true) {
        clase_menu = 'menu menu-oculto-celular'
    }

    return (
        <nav className={clase_menu} aria-label='Menú principal'>
            <Link to={'/'} className='menu-item'>
                <svg className='menu-icono' viewBox='0 0 24 24' aria-hidden='true'>
                    <path d='M4 5h16v11H8l-4 4z' />
                </svg>
                <span>Chats</span>
            </Link>
            <Link to={'/new-contact'} className='menu-item'>
                <svg className='menu-icono' viewBox='0 0 24 24' aria-hidden='true'>
                    <circle cx='10' cy='8' r='4' />
                    <path d='M2 21c0-4 4-6 8-6s8 2 8 6M19 4v6M16 7h6' />
                </svg>
                <span>Nuevo contacto</span>
            </Link>
            <Link to={'/register'} className='menu-item'>
                <svg className='menu-icono' viewBox='0 0 24 24' aria-hidden='true'>
                    <circle cx='12' cy='8' r='4' />
                    <path d='M4 21c0-4 4-6 8-6s8 2 8 6' />
                </svg>
                <span>Registro</span>
            </Link>
        </nav>
    )
}
