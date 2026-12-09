import Sidebar from "../Components/Sidebar/Sidebar";
import MenuLateral from "../Components/MenuLateral/MenuLateral";
import NewContactForm from "../Components/NewContactForm/NewContactForm";
import './NewContactScreen.css'

export default function NewContactScreen() {
    return (
        <div className='layout'>
            <MenuLateral />

            <div className='layout-lista layout-lista-detalle'>
                <Sidebar />
            </div>

            <section className='nuevo-contacto'>
                <NewContactForm />
            </section>
        </div>
    )
}
