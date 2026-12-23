// Muestra todas las propuestas y puedes votar
import type { Proposal } from "../types";
import VoteButton from "./VoteButton";
import StatusBadge from "./StatusBadge";

interface ProposalCardProps {

    proposal: Proposal;
    hasVoted: boolean;
    onVote: (id: string) => void;

}

export default function ProposalCard({proposal, hasVoted, onVote} : ProposalCardProps){

    return (
        <article className={`flex items-center justify-between gap-4 rounded-3xl border 
            bg-surface p-4 text-primary transition-shadow hover:shadow-md ${
            hasVoted ? "border-peach" : "border-border"
            }`}>

            <div className="min-w-0 flex-1">
                <h2 className='text-lg font-semibold'>{proposal.title}</h2>
            
                {proposal.description && (
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                        {proposal.description}
                    </p>
                )}

                <div className="mt-3 flex flex-wrap items-center gap-3">
                    <StatusBadge status={proposal.status} />

                    {proposal.url && (
                        <a 
                            href= {proposal.url}
                            target= "_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-semibold text-muted underline underline-offset-4 hover:text-primary"
                
                        > ↗ Enlace </a>
                    )}
                </div>
            </div>

            
            <VoteButton 
                votes= {proposal.voteCount}
                hasVoted= {hasVoted}
                onVote={() => onVote(proposal.id)}
                disabled={proposal.status === "completed"}
            />
        </article>
    );
}