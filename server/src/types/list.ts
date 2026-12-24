// Crea el modelo de la lista
export type Category =

  | "plans"
  | "movie"
  | "series"
  | "books"
  | "other";

export interface List {

    id: string;
    name: string;
    category: Category;
    createdAt: string;
}

// Datos necesarios para crear una lista
export interface CreateListData {
    
    name: string;
    category: Category;
}