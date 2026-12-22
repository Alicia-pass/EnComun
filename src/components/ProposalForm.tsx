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

    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
        >
        <h2 className="text-xl font-semibold text-gray-900"> Añadir propuesta </h2>

        <label className="block">
            <span className="mb-2 block font-medium">Título</span>
            <input
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="Ej. Interstellar"
                className="w-full rounded-lg border px-4 py-2"
            />
        </label>

        <label className="block">
            <span className="mb-2 block font-medium">Descripción</span>
            <textarea
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="Describe tu propuesta"
                className="w-full rounded-lg border px-4 py-2"
                rows={3}
            />
        </label>

        <label className="block">
            <span className="mb-2 block font-medium">Enlace</span>
            <input
                type="url"
                value={url}
                onChange={(event) => setUrl(event.target.value)}
                placeholder="https://..."
                className="w-full rounded-lg border px-4 py-2"
            />
        </label>

        <label className="block">
            <span className="mb-2 block font-medium">Estado</span>
            <select
                value={status}
                onChange={(event) =>
                setStatus(event.target.value as ProposalStatus)
                }
                className="w-full rounded-lg border bg-white px-4 py-2"
            >
                <option value="pending">Pendiente</option>
                <option value="completed">Realizado</option>
            </select>
        </label>                                                                  

        {error && ( <p role="alert" className="text-sm text-red-600"> {error} </p> )}

        <button
            type="submit"
            className="rounded-lg bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700"
        > Añadir propuesta </button>
    </form>
  );
}

