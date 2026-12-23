// Barra de navegación entre las páginas
import { NavLink } from "react-router-dom";
import { useAppContext } from "../hooks/useAppContext";

export default function Navbar() {

    const { participantName } = useAppContext();

    const linkClass = ({ isActive }: { isActive: boolean }) =>
        `rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
      
            isActive
            ? "bg-primary text-surface"
            : "text-primary hover:bg-peach"
        }`;

    return (
        <header className="bg-background px-6 py-5 text-primary">
            <nav    aria-label="Navegación principal"
                    className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
        
                <NavLink   to="/"  end  className="flex items-center gap-3">
                    <span   aria-hidden="true"
                        className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-2xl text-peach"
                    > ✓ </span>

                    <span className="font-serif text-3xl font-bold tracking-tight">EnComún</span>
                </NavLink>

                <div className="flex flex-wrap items-center gap-2">
                    <NavLink to="/" end className={linkClass}>Inicio</NavLink>

                    <NavLink to="/lists" className={linkClass}>Mis listas</NavLink>

                    <NavLink to="/lists/new" className={linkClass}>Crear lista</NavLink>
                    
                </div>
                
                <span className="rounded-full bg-surface px-4 py-2 text-sm font-medium text-muted">
                    {participantName}
                </span>
        
            </nav>
        </header>
    );
}