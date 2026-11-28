import connection from "../database/db.js";

const selectProductsForSale = (ids, db = connection) => {
    const sql = "SELECT id, name, price, active FROM products WHERE id IN (?)";
    return db.query(sql, [ids]);
};

const insertIntoSales = (date, totalPrice, userName, db = connection) => {
    const sql = "INSERT INTO sales (`date`, total_price, user_name) VALUES (?, ?, ?)";
    return db.query(sql, [date, totalPrice, userName]);
};

const insertIntoProductSales = (productId, saleId, quantity, unitPrice, db = connection) => {
    const sql = "INSERT INTO product_sales (product_id, sale_id, quantity, unit_price) VALUES (?, ?, ?, ?)";
    return db.query(sql, [productId, saleId, quantity, unitPrice]);
};

export default { selectProductsForSale, insertIntoSales, insertIntoProductSales };