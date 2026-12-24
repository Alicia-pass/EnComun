// Crear rutas de las listas
import { Router } from "express";
import { getLists, postList } from '../controllers/listControllers';
const router = Router();

router.get("/lists", getLists);

router.post("/lists", postList);

export default router;