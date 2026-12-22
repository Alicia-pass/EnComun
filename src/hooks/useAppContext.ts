// Facilita el acceso al contexto desde cualquier componente dentro del Provider
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

export function useAppContext() {
    const context = useContext(AppContext);

    if (!context) {
        throw new Error("useAppContext requiere AppProvider");
    }

    return context;
}