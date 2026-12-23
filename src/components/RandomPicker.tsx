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
        <section className="space-y-3">
            {/*Botón*/}
            <button
                type="button"
                onClick={handlePick}
                disabled={pending.length === 0}
                className="flex items-center justify-center gap-2 rounded-2xl bg-lavender px-5 py-3 font-semibold
                text-primary transition-colors hover:bg-lavender/80 disabled:cursor-not-allowed disabled:opacity-50"
            >
                <span aria-hidden="true" className="text-xl">🎲</span>
            
            Elegir al azar
            </button>

            {/*Botón desactivado si no hay propuestas*/}
            {pending.length === 0 && (<p className="text-sm text-muted">No hay propuestas pendientes.</p>)}

            {/*Muestra la propuesta seleccionada*/}
            {selected && (
                <div role="status"
                    className="rounded-2xl border border-border bg-soft-green p-4 text-primary"
                >
                    <p className="text-sm text-muted">Propuesta seleccionada</p>

                    <h3 className="mt-1 text-xl font-semibold">{selected.title}</h3>
                </div>
            )}
        </section>
    );
}