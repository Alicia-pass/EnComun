// Seleccionar una categoría
import type { Category } from '../types';

interface CategorySelectorProps {

    value: Category;
    onChange: (category : Category) => void;

}

const categories: {value: Category; label: string}[] = [
    {value: "plans", label: "Planes" },
    {value: "books", label: "Libros"},
    {value: "movie", label: "Películas"},
    {value: "series", label: "Series"},
    {value: "other", label: "Otros"},
];


export default function CategorySelector ({value, onChange} : CategorySelectorProps){

    return(
        <fieldset>
            <legend className="text-base font-semibold text-primary">Categoría</legend>

            <p className="mt-1 text-sm text-muted">Elige la categoría que mejor encaje con tu lista.</p>

            <div className="mt-3 flex flex-wrap gap-2">
                {categories.map((category) => {
                    const isSelected = value === category.value;

                    return (
                        <button
                            key={category.value}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => onChange(category.value)}
                            className={`rounded-2xl border px-4 py-3 text-sm font-semibold transition-colors ${
                                isSelected
                                ? "border-primary bg-primary text-surface"
                                : "border-border bg-surface text-primary hover:bg-peach"
                            }`}
                        >
                        {isSelected && (
                            <span aria-hidden="true" className="mr-2 text-peach">✓</span>
                        )}

                        {category.label}
                        </button>
                    );
                })}
            </div>
        </fieldset>

    );
}