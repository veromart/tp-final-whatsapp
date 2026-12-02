import React from 'react'
import whatsappLogo from '../../assets/whatsapp-logo.svg'

/* Cartel de la derecha cuando todavia no se eligio ningun chat (solo se ve en tablet y compu) */
export default function NotContactSelected() {
  return (
    <section className='layout-vacio'>
      <img src={whatsappLogo} alt='' width='80' height='80' />
      <h2>WhatsApp Web</h2>
      <p>Aún no seleccionaste ningún contacto.</p>
    </section>
  )
}
