// Botón para votar las propuestas
interface VoteButtonProps {

    votes: number;
    hasVoted: boolean;
    onVote: () => void;
    disabled?: boolean;

}

export default function VoteButton ({ votes, hasVoted, onVote, disabled = false} : VoteButtonProps){

    return(
        <button 
            type= "button"
            onClick={onVote}
            disabled={disabled}
            aria-pressed={hasVoted}
            aria-label={`${hasVoted ? "Retirar voto" : "Votar"} · ${votes} votos`}
            className={`flex min-w-16 shrink-0 flex-col items-center justify-center rounded-2xl px-3 py-2 
                transition-colors disabled:cursor-not-allowed disabled:opacity-50  
                ${hasVoted
                    ? "bg-primary text-surface"
                    : "bg-background text-primary hover:bg-lavander"
                }`}
        > 
            <span aria-hidden="true" className="text-xl">{hasVoted ? "✓" : "↑"}</span>

            <span className="text-lg font-bold">{votes}</span>

            <span className="text-xs">{votes === 1 ? "voto" : "votos"}</span>
        
        </button>
    );
}