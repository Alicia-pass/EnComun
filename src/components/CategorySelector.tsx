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
        <label className='block'>
            <span className='mb-2 block font-medium text-gray-700'> Categoría </span>

            <select 
                value= {value}
                onChange={(event) => onChange(event.target.value as Category)}
                className='w-full rounded-lg border border-gray-300 bg-whitw px-4 py-2 focus:border-indigo-500 focus:outline-none'
            >
                {categories.map((category) => (
                    <option key={category.value} value={category.value}> {category.label} </option>
                ))}
            </select>
        </label>

    );
}