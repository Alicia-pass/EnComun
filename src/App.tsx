
import { useEffect, useState } from "react";
import HomePage from "./pages/HomePage";
import { useProposals } from "./hooks/useProposals";
import type { List, Category, Proposal } from "./types";
import Navbar from "./components/Navbar";
import { Routes, Route } from "react-router-dom";
import ListDetailRoute from "./pages/ListDetailRoute";
import NotFoundPage from "./pages/NotFoundPage";
import Notification from "./components/Notification";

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
    setProposals,
    votedIds,
    handleVote,
  } = useProposals(initialProposals);

  const [lists, setLists] = useState<List[]>([]);

  const [notification, setNotification] = useState<{ message: string } | null>(null);

  // Cerrar la notificación automáticamente
  useEffect(() => {
    if (!notification) return;

    const timer = window.setTimeout(() => {setNotification(null);}, 3000);

    return () => window.clearTimeout(timer);
  }, [notification]);

  // Crear lista y estado
  function handleCreateList(data: { name: string; category: Category; }) {
    
    const newList: List = {
      
      id: crypto.randomUUID(),
      ...data,
      createdAt: new Date().toISOString(),
    };

    setLists((current) => [...current, newList]);

    setNotification({message: "Lista creada correctamente.",});

  }

  function handleCreateProposal( listId: string, data: Pick<Proposal, "title" | "description" | "url" | "status">) {
  
    const newProposal: Proposal = {
      
      id: crypto.randomUUID(),
      listId,
      ...data,
      voteCount: 0,
      createdAt: new Date().toISOString(),
    };

    setProposals((current) => [...current, newProposal]);

    setNotification({message: "Propuesta guardada correctamente.",});

  }

  useEffect(() => {
    document.title = `EnComún · ${proposals.length} propuestas`;
  }, [proposals.length]);


  return (
    <>
    <Navbar />
      <Routes>
        <Route path="/" element={<HomePage lists={lists} onCreateList={handleCreateList}/>} />

        <Route path="/lists" element={<HomePage lists={lists} onCreateList={handleCreateList}/>}/>

        <Route path="/lists/new" element={<HomePage lists={lists} onCreateList={handleCreateList} />}/>

        <Route path="/lists/:id" 
          element={
            <ListDetailRoute
              lists={lists}
              proposals={proposals}
              votedIds={votedIds}
              onVote={handleVote}
              onCreateProposal={handleCreateProposal}
            />
          }
       />

        <Route path="*" element={<NotFoundPage />}/>
      </Routes>
      
      {/*Notificación de confirmación*/}
      {notification && (
        <Notification
          message={notification.message}
          onClose={() => setNotification(null)}
        />
      )}
    </>
  );
}