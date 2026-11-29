import { Router } from "express";
import { createSale } from "../controllers/sale.controllers.js";
import { requireRole, validateSale } from "../middlewares/middlewares.js";

const router = Router();

router.post("/", requireRole("cliente"), validateSale, createSale);

export default router;