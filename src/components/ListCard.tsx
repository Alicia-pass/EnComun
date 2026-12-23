// Muestra la lista 
import type { Category, List } from '../types';

interface ListCardProps {

    list: List;
    proposalCount?: number;

}

// Definir estilo de la lista
const categoryLabels: Record<Category, string> = {

  plans: "Planes",
  movie: "Películas",
  series: "Series",
  books: "Libros",
  other: "Otros",

};

const categoryIcons: Record<Category, string> = {

  plans: "📅",
  movie: "🎬",
  series: "📺",
  books: "📚",
  other: "✦",

};

const categoryColors: Record<Category, string> = {

  plans: "bg-peach",
  movie: "bg-lavender",
  series: "bg-lavender",
  books: "bg-soft-green",
  other: "bg-background",

};

// Definir los datos de la lista
export default function ListCard ({list, proposalCount} : ListCardProps) {

    return (
        <article className="flex items-center gap-4 rounded-3xl 
                border border-border bg-surface p-4 text-primary transition-shadow hover:shadow-md">
            <div  aria-hidden="true"
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-xl 
                    ${categoryColors[list.category]}`}
                >{categoryIcons[list.category]}</div>
            
            <div className="min-w-0 flex-1">
                <h2 className='text-xl font-semibold text-gray-900'>{list.name}</h2>

                <p className="text-sm text-muted">
                    {categoryLabels[list.category]}

                    {proposalCount !== undefined && ` · ${proposalCount} propuestas`}
                </p>
            </div>
        </article>
    );
}