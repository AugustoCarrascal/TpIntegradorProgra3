/*============================
    Modelos producto
============================*/

import connection from "../database/db.js"; // Importo la conexion a la BBDD



////////////////////////////////
// Seleccionar productos activos
const selectActiveProducts = () => {
    const sql = "SELECT id, name, price, image FROM products WHERE active = ?";
    return connection.query(sql, [1]);
}


////////////////////////////////
// Seleccionar los productos
const selectAllProducts = () => {

    // Optimizacion 2: No seleccionar todo, solo traer las columnas necesarias (mas eficiente en memoria, en red)
    const sql = "SELECT id, name, price, image, category, active FROM products";
    return connection.query(sql);
}



////////////////////////////////
// Seleccionar los productos
const selectProductById = (id) => {

    // Optimizacion 4: No seleccionar todo, solo traer las columnas necesarias (mas eficiente en memoria, en red)
    const sql = `SELECT id, name, price, image, category, active FROM products WHERE products.id = ?`;

    // Retorna el resultado de la conexion
    return connection.query(sql, [id]);
}



////////////////////////////////
// Crear producto
const insertNewProduct = (name, image, category, price) => {

    // Los placeholders "?" son una medida de seguridad para prevenir ataques de seguridad informatica como la inyeccion SQL
    const sql = "INSERT INTO products (name, image, category, price) VALUES (?, ?, ?, ?)";
    
    return connection.query(sql, [name, image, category, price]);
}



////////////////////////////////
// Actualizar producto
const updateProduct = (name, image, price, category, active, id) => {

    const sql = "UPDATE products SET name = ?, image = ?, price = ?, category = ?, active = ? WHERE id = ?";
    
    return connection.query(sql, [name, image, price, category, active, id]);
}



////////////////////////////////
// Eliminar producto
const deleteProduct = (id) => {
    const sql = "DELETE FROM products WHERE id = ?";
    
    return connection.query(sql, [id]);
}

////////////////////////////////
// Seleccionar una pagina de productos (con filtros opcionales)
const buildWhere = (onlyActive, category) => {
    const conditions = [];
    const params = [];

    if (onlyActive) conditions.push("active = 1");
    if (category) {
        conditions.push("category = ?");
        params.push(category);
    }

    const where = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
    return { where, params };
}

const selectProductsPage = (limit, offset, onlyActive, category) => {
    const { where, params } = buildWhere(onlyActive, category);
    const sql = `SELECT id, name, description, price, image, category, active FROM products ${where} ORDER BY id LIMIT ? OFFSET ?`;
    return connection.query(sql, [...params, limit, offset]);
}

const countProducts = (onlyActive, category) => {
    const { where, params } = buildWhere(onlyActive, category);
    const sql = `SELECT COUNT(*) AS total FROM products ${where}`;
    return connection.query(sql, params);
}
////////////////////////////////
// Cambiar el estado activo (baja / alta logica)
const updateProductActive = (id, active) => {
    const sql = "UPDATE products SET active = ? WHERE id = ?";

    return connection.query(sql, [active ? 1 : 0, id]);
}


export default {
    updateProductActive,
    selectAllProducts,
    selectProductById,
    insertNewProduct,
    updateProduct,
    deleteProduct,
    selectActiveProducts,
    selectProductsPage,
    countProducts
}