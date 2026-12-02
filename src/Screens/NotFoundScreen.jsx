import React from 'react'
import { Link } from 'react-router'
import Navbar from '../Components/Navbar/Navbar'

export default function NotFoundScreen() {
  return (
    <div className='pagina'>
      <Navbar />
      <main className='pantalla-centrada'>
        <h1>Página no encontrada (404)</h1>
        <Link to={'/home'}>Ir a la pantalla principal</Link>
      </main>
    </div>
  )
}
