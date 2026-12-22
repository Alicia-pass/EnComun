// Definir la información que compartirán los componentes
import { createContext } from "react";

export interface AppContextType {

  participantName: string;
  setParticipantName: (name: string) => void; 
  
}

export const AppContext = createContext<AppContextType | null>(null);