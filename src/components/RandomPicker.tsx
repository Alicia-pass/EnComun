// Elegir propuesta al azar
import { useState } from "react";
import type { Proposal } from "../types";

interface RandomPickerProps {

  proposals: Proposal[];

}

export default function RandomPicker({proposals,}: RandomPickerProps) {
    
    // Guarda el id de la propuesta seleccionada
    const [selectedId, setSelectedId] = useState<string | null>(null);

    // Se seleccionan las propuestas pendientes
    const pending = proposals.filter((proposal) => proposal.status === "pending");
    
    const selected = pending.find((proposal) => proposal.id === selectedId);

    function handlePick() { // Se genera un número aleatorio y se convierte en un índice válido
        
        if (pending.length === 0) return;
        
        const index = Math.floor(Math.random() * pending.length);
        setSelectedId(pending[index].id);
    }

    return (
        <section className="rounded-xl border bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900">Elegir al azar</h2>

            <p className="mt-2 text-gray-600">La aplicación elegirá una propuesta por vosotros.</p>

            <button
                type="button"
                onClick={handlePick}
                disabled={pending.length === 0}
                className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
            >Elegir al azar</button>

            {pending.length === 0 && (
                <p className="mt-3 text-gray-500"> No hay propuestas pendientes.</p>
            )}

            {selected && (
                <div role="status" className="mt-4 rounded-lg bg-indigo-50 p-4">
                    <p className="text-sm text-indigo-700">Propuesta seleccionada</p>
                    <h3 className="text-lg font-semibold text-indigo-900">{selected.title}</h3>
                </div>
            )}
        </section>
    );
}