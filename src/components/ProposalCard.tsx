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
        <article className='rounded-xl border border-gray-200 bg-white p-5 shadow-sm'>
            <h2 className='text-xl font-semibold text-gray-900'>
                {proposal.title}
            </h2>
            
            <p className='mt-2 text-gray-600'>
                {proposal.description}
            </p>
            <StatusBadge status={proposal.status} />

            {proposal.url && (
                <a 
                    href= {proposal.url}
                    target= "_blank"
                    rel="noopener noreferrer"
                    className="mt-3 block text-indigo-600 underline"
                
                > Ver enlace </a>
            )}

            <VoteButton 
                votes= {proposal.voteCount}
                hasVoted= {hasVoted}
                onVote={() => onVote(proposal.id)}
            />
        </article>
    );
}