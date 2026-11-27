import { Router } from "express";
import { createSale } from "../controllers/sale.controllers.js";
import { requireRole } from "../middlewares/middlewares.js";

const router = Router();

router.post("/", requireRole("cliente", "admin"), createSale);

export default router;
