// Crear el servicio de la lista
import { randomUUID } from "node:crypto";
import type { List, CreateListData } from "../types/list.js";

// Almacena temporalmente las listas
const lists: List[] = [];

// Devuelve todas las listas
export function getAllLists(): List[] {

    return lists;
}

// Crea una nueva lista
export function createList(data: CreateListData): List {

    const newList: List = {
        id: randomUUID(),
        name: data.name,
        category: data.category,
        createdAt: new Date().toISOString(),
    };

    lists.push(newList);

    return newList;
}