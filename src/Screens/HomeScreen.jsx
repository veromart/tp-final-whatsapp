import Sidebar from "../Components/Sidebar/Sidebar";
import MenuLateral from "../Components/MenuLateral/MenuLateral";
import NotContactSelected from "../Components/NotContactSelected/NotContactSelected";

/* Pantalla de inicio: menu + lista de chats + cartel de la derecha */
export default function HomeScreen() {
    return (
        <div className='layout'>
            <MenuLateral />

            <div className='layout-lista'>
                <Sidebar />
            </div>

            <NotContactSelected />
        </div>
    )
}
