// Muestra la lista 
import type { List } from '../types';

interface ListCardProps {

    list: List;

}

// Definir los datos de la lista
export default function ListCard ({list} : ListCardProps) {

    return (
        <article className='rounded-xl border border-gray-200 bg-white p-5 shadow-sm'>
            <h2 className='text-xl font-semibold text-gray-900'>
                {list.name}
            </h2>

            <p className='mt-2 text-sm text-gray-600'>
                Categoría: {list.category}
            </p>
        </article>
    );
}