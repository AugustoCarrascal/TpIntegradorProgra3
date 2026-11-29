/*=====================
    Rutas producto
=====================*/

import { Router } from "express";
import { requireRole, validateActive, validateId, validatePagination, validateProduct } from "../middlewares/middlewares.js";
import { createProduct, getAllProducts, getProductById, modifyProduct, removeProduct, setProductActive } from "../controllers/product.controllers.js";

const router = Router();


/////////////////////////
// GET all products
router.get("/", validatePagination, getAllProducts);



/////////////////////////
// GET product by id
router.get("/:id", validateId, getProductById);



/////////////////////////
// POST product
router.post("/", requireRole("admin"), validateProduct, createProduct);



/////////////////////////
// PUT product
router.put("/", requireRole("admin"), validateProduct, modifyProduct);



/////////////////////////
// DELETE product
router.delete("/:id", requireRole("admin"), validateId, removeProduct);

/////////////////////////
// DELETE product
router.delete("/:id", requireRole("admin"), validateId, removeProduct);

/////////////////////////
// PATCH product active (baja / alta logica)
router.patch("/:id/active", requireRole("admin"), validateId, validateActive, setProductActive);



// Exportamos todas las rutas de producto
export default router;