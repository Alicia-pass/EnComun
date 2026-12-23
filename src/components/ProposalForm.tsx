// Formulario para añadir propuestas
import { useState } from "react";
import type { FormEvent } from "react";
import type { ProposalStatus } from "../types";

interface ProposalFormData {

  title: string;
  description: string;
  url: string;
  status: ProposalStatus;

}

interface ProposalFormProps {

  onSubmit: (data: ProposalFormData) => void;

}

export default function ProposalForm({ onSubmit }: ProposalFormProps) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [url, setUrl] = useState("");
    const [status, setStatus] = useState<ProposalStatus>("pending");
    const [error, setError] = useState("");

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!title.trim()) {
            setError("El título es obligatorio.");
            return;
        }

        onSubmit({
      
            title: title.trim(),
            description: description.trim(),
            url: url.trim(),
            status,

        });


        setTitle("");
        setDescription("");
        setUrl("");
        setStatus("pending");
        setError("");

    }

    const fieldClass ="w-full rounded-2xl border border-border bg-surface px-4 py-3 text-primary"+
                    "placeholder:text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";

    return (
        <form onSubmit={handleSubmit}
            className="mx-auto w-full max-w-xl space-y-6 text-primary"
        >
            {/*Cabecera*/}
            <header className="rounded-3xl bg-lavender p-6">
                <div aria-hidden="true"
                    className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-surface text-2xl"
                >+</div>

                <h1 className="font-serif text-4xl font-bold">Nueva propuesta</h1>

                <p className="mt-2 text-sm text-muted sm:text-base">Añade un plan para que el grupo pueda votarlo.</p>
            </header>

            {/*Título*/}
            <label className="block">
                <span className="mb-2 block font-semibold">Título</span>

                <input
                    type="text"
                    value={title}
                    onChange={(event) => {setTitle(event.target.value);setError("");}}
                    placeholder="Ej. Ruta en bici"
                    aria-invalid={Boolean(error)}
                    className={fieldClass}
                />
            </label>

            {/*Descripicón*/}
            <label className="block">
                <span className="mb-2 block font-semibold">Descripción</span>

                <textarea
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                    placeholder="Describe tu propuesta"
                    rows={4}
                    className={`${fieldClass} resize-y`}
                />
            </label>

            {/*Enlace*/}
            <label className="block">
                <span className="mb-2 block font-semibold">Enlace    
                    <span className="ml-2 text-sm font-normal text-muted">Opcional</span>
                </span>

                <input
                    type="url"
                    value={url}
                    onChange={(event) => setUrl(event.target.value)}
                    placeholder="https://"
                    className={fieldClass}
                />
            </label>

            {/*Estado*/}
            <label className="block">
                <span className="mb-2 block font-semibold">Estado</span>

                <select
                    value={status}
                    onChange={(event) => setStatus(event.target.value as ProposalStatus)}
                    className={fieldClass}
                >
                    <option value="pending">Pendiente</option>
                    <option value="completed">Completado</option>
                </select>
            </label>

            {/*Error*/}
            {error && (<p role="alert" className="text-sm font-medium text-red-700">{error}</p>)}

            {/*Botón*/}
            <button type="submit"
                className="flex w-full items-center justify-center gap-3 rounded-2xl bg-primary px-6 py-4 
                font-semibold text-surface transition-colors hover:bg-primary/90 
                focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
                <span aria-hidden="true" className="text-peach">✓</span>
            Guardar propuesta
            </button>
        </form>
    );
}

