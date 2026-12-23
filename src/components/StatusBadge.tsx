// Muestra el estado de una propuesta
import type { ProposalStatus } from "../types";

interface StatusBadgeProps {

    status: ProposalStatus;

}

export default function StatusBadge ({ status } : StatusBadgeProps){

    const isPending = status === "pending";

    return(
        <span className= {`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${
            isPending
            ? "bg-peach text-primary"
            : "bg-soft-green text-green-900"
            }`}
        > {!isPending && <span aria-hidden="true">✓</span>}
        
        {isPending ? "Pendiente" : "Completado"}
        </span>
    );
}