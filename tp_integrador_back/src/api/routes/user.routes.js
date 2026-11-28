/*=====================
    Rutas usuario
=====================*/
import { Router } from "express";
import { createAdminUser, createClientUser } from "../controllers/user.controllers.js";
import { requireRole } from "../middlewares/middlewares.js";
const router = Router();

router.post("/", createClientUser);
router.post("/admin", requireRole("admin"), createAdminUser);

export default router;