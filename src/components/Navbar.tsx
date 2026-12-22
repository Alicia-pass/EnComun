// Barra de navegación entre las páginas
import { NavLink } from "react-router-dom";
import { useAppContext } from "../hooks/useAppContext";

export default function Navbar() {

    const { participantName } = useAppContext();

    const linkClass = ({ isActive }: { isActive: boolean }) =>
        `rounded-lg px-4 py-2 font-medium transition ${
      
            isActive
            ? "bg-indigo-100 text-indigo-700"
            : "text-gray-600 hover:bg-gray-100"
        }`;

    return (
        <nav className="border-b border-gray-200 bg-white px-6 py-4">
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
                <NavLink to="/" className="text-2xl font-bold text-indigo-600"> EnComún</NavLink>

                <div className="flex flex-wrap gap-2">
                    <NavLink to="/" end className={linkClass}>Inicio</NavLink>

                    <NavLink to="/lists" className={linkClass}>Mis listas</NavLink>

                    <NavLink to="/lists/new" className={linkClass}>Crear lista</NavLink>
                    
                    <span className="text-sm font-medium text-indigo-700">{participantName}</span>
                </div>
            </div>
        </nav>
    );
}