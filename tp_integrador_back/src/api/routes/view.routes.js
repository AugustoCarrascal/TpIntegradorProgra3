/*=====================
    Rutas vistas
=====================*/
import { Router } from "express";
import { vistaConsultar, vistaCrear, vistaEliminar, vistaModificar, vistaPrincipal } from "../controllers/view.controllers.js";
import { requireRole } from "../middlewares/middlewares.js";
const router = Router();


router.get("/principal", requireRole("admin"), vistaPrincipal);


router.get("/consultar", requireRole("admin"), vistaConsultar);


router.get("/crear", requireRole("admin"), vistaCrear);


router.get("/modificar", requireRole("admin"), vistaModificar);


router.get("/eliminar", requireRole("admin"), vistaEliminar);


export default router;