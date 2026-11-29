/*=====================
    Rutas usuario
=====================*/
import { Router } from "express";
import { createAdminUser, createClientUser, getCurrentClient } from "../controllers/user.controllers.js";
import { requireRole } from "../middlewares/middlewares.js";
const router = Router();

router.get("/session", getCurrentClient);
router.post("/", createClientUser);
router.post("/admin", requireRole("admin"), createAdminUser);

export default router;