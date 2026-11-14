/*===============
modelos producto
================*/


const selectAllProducts =() => {
    const sql = "SELECT id, name, price, image, active FROM products";
    return connection.query(sql);
}



const selectProductById = () =>{
      // Optimizacion 4: No seleccionar todo, solo traer las columnas necesarias (mas eficiente en memoria, en red)
        const sql = `SELECT id, name, price, image, active FROM products WHERE products.id = ${req.id}`;

       return conecction.query(sql, [id]);
}

const InsertNewProduct = (name, image, category, price) => {
      const sql = "INSERT INTO products (name, image, category, price) VALUES (?, ?, ?, ?)";
    
       return connection.query(sql, [name, image, category, price]);
}

const updateProduct = (name, image, price, category, active, id) => {

    const sql = "UPDATE products SET name = ?, image = ?, price = ?, category = ?, active = ? WHERE id = ?";
    
    return connection.query(sql, [name, image, price, category, active, id]);
}


const deleteProduct = (id) => {
    const sql = "DELETE FROM products WHERE id = ?";
    
    return connection.query(sql, [id]);
}
export default {
    selectAllProducts,
    selectProductById,
    updateProduct,
    deleteProduct,
    InsertNewProduct
}