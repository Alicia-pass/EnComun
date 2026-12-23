// Página para conectar los datos de las listas
import { useState } from "react";
import { useParams } from "react-router-dom";
import type { List, Proposal } from "../types";
import ListDetailPage from "./ListDetailPage";
import NotFoundPage from "./NotFoundPage";
import Modal from "../components/Modal";
import ProposalForm from "../components/ProposalForm";

interface ListDetailRouteProps {

  lists: List[];
  proposals: Proposal[];
  votedIds: string[];
  onVote: (id: string) => void;
  onCreateProposal: (listId: string, data: Pick<Proposal, "title" | "description" | "url" | "status">) => void;

}

export default function ListDetailRoute({lists, proposals, votedIds, onVote, onCreateProposal}: ListDetailRouteProps) {
    
    // Obtiene el identificador de la lista
    const { id } = useParams();
    const [isOpen, setIsOpen] = useState(false);

    const list = lists.find((item) => item.id === id);

    if (!list) {
        return <NotFoundPage />;
    }

    return (
        <>
        <ListDetailPage
            list={list}
            proposals={proposals}
            votedIds={votedIds}
            onVote={onVote}
            onAddProposal={() => setIsOpen(true)}
        />

        <Modal
            title="Nueva propuesta"
            isOpen={isOpen}
            onClose={() => setIsOpen(false)}
        >
        
            <ProposalForm onSubmit={(data) => {onCreateProposal(list.id, data); setIsOpen(false);}} />
        </Modal>
        </>
    );
}