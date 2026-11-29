import { Router } from "express";
import { createSale } from "../controllers/sale.controllers.js";
import { validateSale } from "../middlewares/middlewares.js";

const router = Router();

// Publica: el cliente del autoservicio no inicia sesion, solo informa su nombre
router.post("/", validateSale, createSale);

export default router;