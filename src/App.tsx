
import { useEffect } from "react";
import ProposalCard from "./components/ProposalCard";
import { useProposals } from "./hooks/useProposals";
import type { Proposal } from "./types";
import { useAppContext } from "./hooks/useAppContext";

const initialProposals: Proposal[] = [
  {
    id: "1",
    listId: "1",
    title: "Ir al cine",
    description: "Ver una película el viernes",
    url: "",
    status: "pending",
    voteCount: 0,
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    listId: "1",
    title: "Jugar a los bolos",
    description: "Quedar el sábado",
    url: "",
    status: "pending",
    voteCount: 2,
    createdAt: new Date().toISOString(),
  },
];

export default function App() {
  const {
    proposals,
    sortedProposals,
    votedIds,
    handleVote,
  } = useProposals(initialProposals);

  useEffect(() => {
    document.title = `EnComún · ${proposals.length} propuestas`;
  }, [proposals.length]);

  const { participantName, setParticipantName } = useAppContext();

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <h1 className="mb-6 text-3xl font-bold text-indigo-600">EnComún</h1>
      
      <label className="mb-4 block">Tu nombre
        <input
          value={participantName}
          onChange={(event) => setParticipantName(event.target.value)}
          className="ml-3 rounded-lg border px-3 py-2"
        />
      </label>
      <p className="mb-4">Hola, {participantName}</p>

      <section className="space-y-4">
        {sortedProposals.map((proposal) => (
          <ProposalCard
            key={proposal.id}
            proposal={proposal}
            hasVoted={votedIds.includes(proposal.id)}
            onVote={handleVote}
          />
        ))}
      </section>
    </main>
  );
}