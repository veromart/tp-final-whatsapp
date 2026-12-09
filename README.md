WhatsApp Web - Trabajo Práctico Final

Elegí seguir con el clon de WhatsApp Web que veníamos armando en clase y le fui agregando cosas. Está hecho con React y Vite.

Qué hace la app

En la pantalla principal está la lista de chats. Cada contacto muestra su inicial, la hora de su última conexión, el último mensaje y un globito verde con los mensajes sin leer. Arriba está el total de mensajes sin leer y un buscador para filtrar los chats por nombre. Cuando abro un chat, el globito de ese contacto desaparece y el total de arriba baja.

Al tocar un contacto se abre la conversación en /contact/ y el número del contacto. Ahí se ven los mensajes con las tildes de enviado, recibido y visto, y abajo hay un formulario para mandar mensajes nuevos. Tocando el nombre del contacto se abre su perfil.

Desde el menú de la izquierda se puede ir a Nuevo contacto. Ahí escribo un nombre y, si no existe, se agrega a la lista y se abre directo su chat para escribirle. Si el nombre ya existe, me avisa y no lo repite.

También hay una pantalla de Registro y otra de Iniciar sesión, que piden usuario y contraseña. Cuando me registro, la lista de chats me saluda con mi nombre. Si entro a una dirección que no existe, aparece la página 404.
Qué usé de la cursada

Usé componentes y props, y separé las pantallas en la carpeta Screens. Para el estado usé useState, por ejemplo para la lista de contactos, el buscador y los formularios. Hice dos contextos: uno general con la lista de contactos y sus funciones, y otro para el contacto elegido, que lee el número de la dirección con useParams.

Las rutas las hice con React Router, usando Routes, Route, Link y Outlet, y Navigate para que al agregar un contacto se abra su chat. Los formularios usan onSubmit, preventDefault y event.target, y los avisos se muestran con renderizado condicional.

Para cambiar el estado sin modificarlo directo, primero copio la lista y el contacto, y después llamo a setContacts. Los contactos y los mensajes nuevos se guardan en localStorage, así no se pierden al recargar la página.

Los estilos están en un archivo css por componente, con media queries para que se vea bien de 320 a 2000 píxeles. Lo subí a Vercel con el archivo vercel.json para que no dé error 404 al recargar una ruta.


Dificultades

Lo que más me costó fue entender cómo se conectan las rutas con el contexto, y cómo el contexto del detalle lee el número de la dirección para buscar al contacto.

Otra cosa difícil fue agregar mensajes y contactos sin tocar el estado directamente, porque hay que copiar todo antes de cambiarlo.

Por último, tuve que entender la diferencia entre el código y los datos. El código está en GitHub, pero los contactos y mensajes que agrego quedan guardados solo en el navegador donde los cargué. También pensé cómo ordenar el menú: el registro es para la dueña de la app y los contactos se agregan aparte.

Limitaciones

Los datos se guardan en el navegador, así que no se ven desde otra computadora ni desde otro navegador. La contraseña tampoco se controla. Para eso haría falta un backend con base de datos, que todavía no vimos.
