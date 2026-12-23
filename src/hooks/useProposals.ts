// Agrupa la lógica de las propuestas y los votos
import { useState, useMemo, useCallback } from "react";
import type { Proposal } from "../types";

export function useProposals(initialProposals: Proposal[]) {
    const [proposals, setProposals] = useState(initialProposals);
    const [votedIds, setVotedIds] = useState<string[]>([]);
    
    const handleVote = useCallback((id: string): void => {
        const hasVoted = votedIds.includes(id);

        // Actualizar propuestas
        setProposals((current) =>
            current.map((proposal) => 
                proposal.id === id
                    ? {...proposal,voteCount: proposal.voteCount + (hasVoted ? -1 : 1),}
                    : proposal
            )
        );

        // Guarda los id de las propuestas votadas
        setVotedIds((current) => 
            hasVoted
                ? current.filter((votedId) => votedId !== id)
                : [...current, id]
        );
        
        // Si la propuesta está completada desactiva el voto
        const proposal = proposals.find((item) => item.id === id);

        if (!proposal || proposal.status === "completed") {
            return;
        }

    }, [proposals, votedIds]);

    // Devuelve las propuestas ordenadas por votos
    const sortedProposals = useMemo(() => {

        return [...proposals].sort((a, b) => b.voteCount - a.voteCount);

    }, [proposals]);

    return {
        proposals,
        setProposals,
        sortedProposals,
        votedIds,
        handleVote,
    };
}
