
import type { Proposal } from "../types";
import VoteButton from "./VoteButton";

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
            <span className="mt-3 inline-block rounded-full bg-indigo-100 px-3 py-1 text-sm text-indigo-700">
                {proposal.status === "pending" ? "Pendiente" : "Realizado" }
            </span>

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