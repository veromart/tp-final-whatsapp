import React from 'react'
import { Link } from 'react-router'
import './Navbar.css'

export default function Navbar() {
  return (
    <header className='navbar'>
      <h2 className='navbar-marca'>WhatsApp Web</h2>
      <nav className='navbar-links'>
        <Link to={'/'}>Chats</Link>
        <Link to={'/login'}>Iniciar sesión</Link>
        <Link to={'/register'}>Registrarse</Link>
      </nav>
    </header>
  )
}
