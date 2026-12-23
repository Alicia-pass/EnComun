// Formulario para crear listas
import { useState } from "react";
import type { FormEvent } from "react";
import type { Category } from "../types";
import CategorySelector from "./CategorySelector";

interface ListFormProps {

  onSubmit: (data: { name: string; category: Category }) => void;

}

export default function ListForm({ onSubmit }: ListFormProps) {
    const [name, setName] = useState("");
    const [category, setCategory] = useState<Category>("plans");
    const [error, setError] = useState("");

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!name.trim()) {
            setError("El nombre es obligatorio.");
            return;
        }

        onSubmit({ name: name.trim(), category });

        setName("");
        setCategory("plans");
        setError("");

    }
    
    return (
        <form
            onSubmit={handleSubmit}
            className="mx-auto w-full max-w-xl space-y-6 text-primary"
        >
        
            {/* Cabecera */}
            <header className="rounded-3xl bg-peach p-6">
                <div aria-hidden="true"
                    className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-surface"
                >
                    <svg 
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                    >
                        <rect x="5" y="3" width="14" height="18" rx="3" />
                        <path d="M9 8h6M9 12h6M9 16h4" />
                    </svg>
                </div>

                <h1 className="font-serif text-4xl font-bold">Nueva lista</h1>

                <p className="mt-2 text-sm text-muted sm:text-base">Reúne en un mismo sitio los planes de tu grupo.</p>
            </header>

            {/* Nombre */}
            <label className="block">
                <span className="mb-2 block font-semibold">Nombre de la lista</span>

                <input
                    type="text"
                    value={name}
                    onChange={(event) => {setName(event.target.value);setError("");}}
                    placeholder="Ej. Planes del finde"
                    aria-invalid={Boolean(error)}
                    className="w-full rounded-2xl border border-border bg-surface px-4 py-3 text-primary 
                    placeholder:text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
            </label>

            {/* Categoría */}
            <CategorySelector value={category} onChange={setCategory} />

            {/* Información */}
            <div className="flex items-start gap-3 rounded-2xl bg-soft-green p-4">
                <span aria-hidden="true" className="text-2xl">✳</span>

                <div>
                    <p className="font-semibold">Los planes se hacen en grupo</p>

                    <p className="mt-1 text-sm text-muted">Una vez creada, podrás compartir la lista con un enlace.</p>
                </div>
            </div>

            {/* Error */}
            {error && (<p role="alert" className="text-sm font-medium text-red-700">{error}</p>)}

            {/* Botón */}
            <button type="submit"
                className="flex w-full items-center justify-center gap-3 rounded-2xl bg-primary px-6 py-4 
                font-semibold text-surface transition-colors hover:bg-primary/90 
                focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
                <span aria-hidden="true" className="text-peach">✓</span>

            Crear lista
            </button>
        </form>
    );
}
