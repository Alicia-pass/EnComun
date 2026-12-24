// Comprueba los datos y llama al sevicio
import type { Request, Response } from "express";
import type { Category } from "../types/list.js";

import { getAllLists, createList } from "../services/listService.js";

const categories: Category[] = [

    "plans",
    "movie",
    "series",
    "books",
    "other",
];

export function getLists( _req: Request, res: Response): void {
  
    res.status(200).json(getAllLists()); // Consulta correcta

}

export function postList( req: Request, res: Response): void {

    const { name, category } = req.body ?? {};

    if (typeof name !== "string" || !name.trim()) {
        
        // Datos incorrectos
        res.status(400).json({error: { message: "El nombre es obligatorio." },});
        
        return;
    }

    if (!categories.includes(category)) {
        
        // Datos incorrectos
        res.status(400).json({error: { message: "La categoría no es válida." },});
        
        return;
    }

    const list = createList({name: name.trim(), category });

    res.status(201).json(list); // Lista creada
}