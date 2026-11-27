/*=====================
    Rutas usuario
=====================*/
import { Router } from "express";
import { createClientUser } from "../controllers/user.controllers.js";
const router = Router();

router.post("/", createClientUser)

export default router;