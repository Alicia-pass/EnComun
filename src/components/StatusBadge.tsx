// Muestra el estado de una propuesta
import type { ProposalStatus } from "../types";

interface StatusBadgeProps {

    status: ProposalStatus;

}

export default function StatusBadge ({ status } : StatusBadgeProps){

    return(
        <span className= {`inline-block rounded-full px-3 py-1 text-sm font-medium ${
            status === "pending"
            ? "bg-yellow-100 text-yellow-800"
            : "bg-green-100 text-green-800"
        }`}
        > {status === "pending" ? "Pendiente" : "Realizado"} </span>
    );
}