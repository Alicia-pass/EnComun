// Página que muestra todas las propuestas de la lista
import { useMemo } from "react";
import { Link } from "react-router-dom";
import type { List, Proposal } from "../types";
import ProposalCard from "../components/ProposalCard";
import RandomPicker from "../components/RandomPicker";

interface ListDetailPageProps {
  list: List;
  proposals: Proposal[];
  votedIds: string[];
  onVote: (id: string) => void;
  onAddProposal: () => void;
}

export default function ListDetailPage({list, proposals, votedIds, onVote, onAddProposal}: ListDetailPageProps) {
    
    const sortedProposals = useMemo(() => {
        return proposals
        .filter((proposal) => proposal.listId === list.id)
        .sort((a, b) => b.voteCount - a.voteCount);
    }, [proposals, list.id]);

    const completedCount = sortedProposals.filter((proposal) => proposal.status === "completed").length;

    return (
        <main className="min-h-screen bg-background px-6 py-6 text-primary">
            
            <div className="mx-auto max-w-xl">

                {/*Botón hacia atrás*/}
                <Link to="/" className="mb-6 inline-block font-semibold hover:text-muted">
                    ← Mis listas
                </Link>

                {/*Cabecera*/}
                <header className="rounded-3xl bg-peach p-6">
                    <span className="rounded-full bg-surface px-3 py-1 text-xs font-bold uppercase">
                    {list.category}
                    </span>

                    <h1 className="mt-4 font-serif text-4xl font-bold">{list.name}</h1>

                    <p className="mt-2 text-muted">
                        {sortedProposals.length} propuestas · {completedCount} completadas
                    </p>
                </header>

                {/*Botón propuesta aleatoria*/}
                <div className="mt-4"><RandomPicker proposals={sortedProposals} /></div>

                {/*Propuestas*/}
                <section className="mt-10">

                    <div className="mb-4 flex items-center justify-between">

                        <h2 className="font-serif text-3xl font-bold">Propuestas</h2>

                        <span className="text-sm font-semibold text-muted">Más votadas</span>
                    </div>

                    <div className="space-y-3">
                        {sortedProposals.map((proposal) => (
                            <ProposalCard
                                key={proposal.id}
                                proposal={proposal}
                                hasVoted={votedIds.includes(proposal.id)}
                                onVote={onVote}
                            />
                        ))}

                        {sortedProposals.length === 0 && ( 
                            <p className="rounded-2xl bg-surface p-4 text-muted">
                                Todavía no hay propuestas en esta lista.
                            </p>
                        )}
                    </div>
                </section>

                {/*Botón*/}
                <button
                    type="button"
                    onClick={onAddProposal}
                    className="mt-8 w-full rounded-2xl bg-primary px-6 py-4 font-semibold text-surface hover:bg-primary/90"
                >
                + Añadir propuesta
                </button>
            </div>
        </main>
    );
}
