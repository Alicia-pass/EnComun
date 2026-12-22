// Botón para votar las propuestas
interface VoteButtonProps {

    votes: number;
    hasVoted: boolean;
    onVote: () => void;

}

export default function VoteButton ({ votes, hasVoted, onVote} : VoteButtonProps){

    return(
        <button 
            type= "button"
            onClick={onVote}
            aria-pressed={hasVoted}
            className={`rounded-lg px-4 py-2 font-medium transition ${
                hasVoted
                ? "bg-indigo-100 text-indigo-700"
                : "bg-indigo-600 text-white hover:bg-indigo-700"
            }`}
            > {hasVoted ? "Retirar voto" : "Votar"} · {votes} </button>
    );
}