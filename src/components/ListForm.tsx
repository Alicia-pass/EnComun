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
            className="space-y-4 rounded-xl border bg-white p-6 shadow-sm"
        >
        <h2 className="text-xl font-semibold">Crear lista</h2>

        <label className="block">

            <span className="mb-2 block font-medium">Nombre</span>

            <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Ej. Películas del viernes"
                className="w-full rounded-lg border px-4 py-2"
            />
        </label>

        <CategorySelector
            value={category}
            onChange={setCategory}
        />

        {error && ( <p role="alert" className="text-sm text-red-600"> {error} </p> )}

        <button
            type="submit"
            className="rounded-lg bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700"
        > Crear lista </button>
    </form>
  );
}
