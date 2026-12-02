# WhatsApp Web – Trabajo Práctico Final (UTN Programador Web Inicial)

Clon simple de WhatsApp Web hecho con **React + Vite**.

## Qué hace

- **Lista de chats** (`/` y `/home`): muestra cada contacto con su inicial, su última conexión, su último mensaje y un globito con los mensajes sin leer. Tiene un **buscador** que filtra los chats por nombre mientras escribís.
- **Chat** (`/contact/:contact_id`): muestra la conversación con el contacto elegido, con tildes de enviado, recibido y visto, y un **formulario** para mandar mensajes nuevos.
- **Perfil** (`/contact/:contact_id/profile`): muestra los datos del contacto (nombre, estado, última conexión y cantidad de mensajes).
- **Iniciar sesión** (`/login`) y **Registro** (`/register`): formularios de ejemplo que muestran un mensaje al enviarse.
- **404** para cualquier dirección que no existe.

## Qué usé (temas de la cursada)

| Tema | Dónde está |
|---|---|
| Componentes y props | `Components/` y `Screens/` |
| Estado con `useState` | `ContactContext.jsx`, `LoginScreen.jsx`, `RegisterScreen.jsx` |
| Contextos (`createContext`, `Provider`, `useContext`) | `ContactContext.jsx` (lista de contactos) y `ContactDetailContext.jsx` (contacto elegido) |
| React Router (`Routes`, `Route`, `Link`, `Outlet`) | `main.jsx`, `App.jsx`, `ContactList.jsx` |
| Parámetros de búsqueda (`useParams`) | `ContactDetailContext.jsx` lee el `:contact_id` de la URL |
| Formulario controlado (`value` + `onChange`) | Buscador de `Sidebar.jsx` |
| Formularios (`onSubmit`, `event.preventDefault()`, `event.target`) | `ContactDetailScreen.jsx`, `LoginScreen.jsx`, `RegisterScreen.jsx` |
| Inmutabilidad (clonar con `...` antes de cambiar el estado) | `addNewMessage` en `ContactContext.jsx` |
| Estilos con `className`, un `.css` por componente y media queries | `index.css` y los `.css` de cada componente |
| Despliegue en Vercel con `vercel.json` | raíz del proyecto |

## Diseño

- **Responsive de 320 px a 2000 px**: en el celular se ve una pantalla por vez (la lista o el chat). Desde 768 px, la lista queda a la izquierda y el chat a la derecha. En pantallas de más de 1600 px, la app queda centrada para que no se estire de más.
- **Accesible**: fondos claros con texto oscuro, colores con buen contraste, etiquetas (`label`) en todos los campos, botones de 44 px de alto como mínimo y un borde visible al navegar con el teclado.
- Los colores están guardados en variables de CSS, en `index.css`.

## Cómo correrlo

```
npm install
npm run dev
```

## Dificultades

- Entender cómo se conectan las rutas con el contexto: la ruta padre envuelve las pantallas de detalle, el contexto lee el número de la URL con `useParams` y busca al contacto.
- El `id` que llega de la URL es texto (`'1'`) y el de los datos es número (`1`): hay que pasarlos a número con `Number()` para compararlos con `===`.
- Agregar un mensaje sin modificar el estado directamente: hay que clonar la lista, el contacto y sus mensajes.

## Limitaciones

Los datos viven en la memoria del navegador: si recargás la página, los mensajes nuevos se pierden. Guardarlos de verdad requiere un backend.
