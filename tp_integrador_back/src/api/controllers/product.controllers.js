/*============================
    Controladores producto
============================*/

// Importamos todos los metodos del modelo con el nombre ProductModels
import ProductModels from "../models/product.models.js";


/////////////////////////
// GET all products
export const getAllProducts = async (req, res) => {

    try {
        // Estos valores ya fueron validados por el middleware validatePagination
        const { page, limit, offset, onlyActive, category } = req.pagination;

        const [rows] = await ProductModels.selectProductsPage(limit, offset, onlyActive, category);
        const [[{ total }]] = await ProductModels.countProducts(onlyActive, category);

        res.status(200).json({
            payload: rows,
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit)
        });

    } catch (error) {
        console.log("Error obteniendo productos: ", error);

        res.status(500).json({
            message: "Error interno del servidor"
        });
    }
}


/////////////////////////
// GET product by id
export const getProductById = async (req, res) => {

    // Optimizacion 2: Manejo de errores con try catch
    try {

        // Este controlador llama al modelo y le pasa el id, para que el modelo haga la consulta pasandole el parametro que le envio el controlador
        const [rows] = await ProductModels.selectProductById(req.id);

        // Optimizacion 5: Devolvemos un codigo 404 para producto no encontrado
        if (rows.length === 0) {
            return res.status(404).json({
                message: `No se encontro producto con id: ${req.id}`
            });
        }

        res.status(200).json({
            payload: rows
        });

    } catch (error) {
        console.log("Error obteniendo productos por id: ", error);

        // Optimizacion 3: Error 500 si fallo la conexion a la BBDD
        res.status(500).json({
            message: "Error interno del servidor"
        });
    }
}



/////////////////////////
// POST product
export const createProduct = async (req, res) => {

    // Optimizacion 2: Manejo de errores con try catch
    try {
        // Hacemos el destructuring de un objeto que parseamos previamente a traves del middleware express.json()
        const { category, image, name, price } = req.body;
    
        const [rows] = await ProductModels.insertNewProduct(name, image, category, price);

        console.log(rows);

        res.status(201).json({
            message: "Producto creado exitosamente",
            productId: rows.insertId // Optimizacion 4: Le pasamos el nuevo id del prod
        });

    } catch (error) {
        console.log("Error creando un producto: ", error);

        // Optimizacion 3: Error 500 si fallo la conexion a la BBDD
        res.status(500).json({
            message: "Error interno del servidor"
        });
    }
}



/////////////////////////
// PUT product
export const modifyProduct = async (req, res) => {

    // Optimizacion 2: Manejo de errores con try catch
    try {
        // Hacemos el destructuring de un objeto que parseamos previamente a traves del middleware express.json()
        const { category, image, name, price, active, id } = req.body;
    
        const [result] = await ProductModels.updateProduct(name, image, price, category, active, id);

        console.log(result);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "No se actualizo el producto"
            });
        }
        
        return res.status(200).json({
            message: "Producto actualizado correctamente"
        });

    } catch (error) {
        console.log("Error creando un producto: ", error);

        // Optimizacion 3: Error 500 si fallo la conexion a la BBDD
        res.status(500).json({
            message: "Error interno del servidor"
        });
    }
}



/////////////////////////
// DELETE product
export const removeProduct = async (req, res) => {
    try {
        const [result] = await ProductModels.deleteProduct(req.id);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: `No se encontro producto con id: ${req.id}`
            });
        }

        res.status(200).json({
            message: `Producto con id ${req.id} eliminado exitosamente`
        });
    } catch (error) {
        if (error.code === "ER_ROW_IS_REFERENCED_2" || error.code === "ER_ROW_IS_REFERENCED") {
            return res.status(409).json({
                message: "No se puede eliminar este producto porque forma parte de una venta. Puedes marcarlo como inactivo."
            });
        }

        console.error("Error eliminando un producto:", error);
        return res.status(500).json({
            message: "Error interno del servidor"
        });
    }
}

/////////////////////////
// PATCH product active (baja / alta logica)
export const setProductActive = async (req, res) => {
    try {
        const { active } = req.body;

        const [result] = await ProductModels.updateProductActive(req.id, active);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: `No se encontro producto con id: ${req.id}`
            });
        }

        res.status(200).json({
            message: active ? "Producto activado correctamente" : "Producto desactivado correctamente"
        });
    } catch (error) {
        console.log("Error cambiando el estado del producto: ", error);

        res.status(500).json({
            message: "Error interno del servidor"
        });
    }
}