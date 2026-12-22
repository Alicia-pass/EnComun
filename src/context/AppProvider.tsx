// Almacena el nombre y deja que los componentes lo usen
import { useState } from "react";
import type { ReactNode } from "react";
import { AppContext } from "./AppContext";

interface AppProviderProps {

  children: ReactNode;

}

export default function AppProvider({ children }: AppProviderProps) {

    const [participantName, setParticipantName] = useState("Invitado");

    return (
        <AppContext.Provider value={{ participantName, setParticipantName }}>
            {children}
        </AppContext.Provider>
    );
}