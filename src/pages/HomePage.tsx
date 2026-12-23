// Página de inicio
import { useState } from "react";
import type { Category, List } from "../types";
import ListCard from "../components/ListCard";
import ListForm from "../components/ListForm";
import Modal from "../components/Modal";
import { useAppContext } from "../hooks/useAppContext";
import { Link, useLocation, useNavigate } from "react-router-dom";

interface HomePageProps {

  lists: List[];
  onCreateList: (data: {name: string; category: Category;}) => void;

}

export default function HomePage({lists, onCreateList}: HomePageProps) {
    
    const [isOpen, setIsOpen] = useState(false);

    const { participantName, setParticipantName } = useAppContext();

    const { pathname } = useLocation();
    
    const navigate = useNavigate();

    const showForm = isOpen || pathname === "/lists/new";

    function closeForm() {
        
        setIsOpen(false);

        if (pathname === "/lists/new") {
            navigate("/", { replace: true });
        }
    }

    return (
        <main className="min-h-screen bg-background px-6 py-6 text-primary">
            <div className="mx-auto max-w-xl">
                {/*Cabecera*/}
                <section className="relative overflow-hidden rounded-[2rem] bg-primary p-6 text-surface">
                 
                    <span aria-hidden="true" className="absolute right-6 top-5 text-4xl text-peach">✳</span>

                    <span className="inline-block rounded-full bg-peach px-3 py-1 text-xs font-bold tracking-widest text-primary">
                        PLANES ENTRE AMIGOS
                    </span>

                    <h1 className="mt-4 font-serif text-4xl font-bold leading-tight sm:text-5xl">
                        Que no se queden planes sin tachar
                    </h1>

                    <p className="mt-4 text-surface/90">Proponed, votad y elegid juntos.</p>
                </section>

                {/*Nombre usuario*/}
                <div className="mt-6">
                    <label className="block font-semibold">
                        Tu nombre
                        <input
                            value={participantName}
                            onChange={(event) => setParticipantName(event.target.value)}
                            className="mt-2 w-full rounded-2xl border border-border bg-surface px-4 py-3"
                        />
                    </label>

                    <p className="mt-2 text-sm text-muted">Hola, {participantName}</p>
                </div>

                {/*Listas*/}
                <section className="mt-10">
                    
                    <div className="mb-5 flex items-center justify-between gap-3">

                        <h2 className="font-serif text-3xl font-bold">Mis listas</h2>

                        <span className="text-sm font-semibold text-muted">
                            {lists.length} {lists.length === 1 ? "LISTA" : "LISTAS"}
                        </span>
                    </div>

                    {lists.length === 0 ? (
                        <p className="rounded-2xl bg-surface p-5 text-muted">
                            Todavía no tienes listas. Crea la primera para empezar.
                        </p>
                    ) : (
                        <div className="space-y-3">
                            {lists.map((list) => (
                                <Link
                                    key={list.id}
                                    to={`/lists/${list.id}`}
                                    className="block rounded-3xl"
                                >
                                    <ListCard list={list} />
                                </Link>
                            ))}
                        </div>
                    )}
                </section>

                {/*Botón*/}
                <button
                    type="button"
                    onClick={() => setIsOpen(true)}
                    className="mt-10 flex w-full items-center justify-center gap-3 rounded-2xl bg-primary px-6 py-4 
                    font-semibold text-surface hover:bg-primary/90"
                >
                    <span aria-hidden="true" className="text-xl">+</span>
                Nueva lista
                </button>

                {/*Abrir formulario*/}
                <Modal
                    title="Crear lista"
                    isOpen={showForm}
                    onClose={closeForm}
                >

                    <ListForm onSubmit={(data) => {onCreateList(data); closeForm();}}/>
                </Modal>
            </div>
        </main>
    );
}