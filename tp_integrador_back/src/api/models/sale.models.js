import connection from "../database/db.js";

const insertIntoSales = (date, totalPrice, userName) => {
    const sql = "INSERT INTO sales (`date`, total_price, user_name) VALUES (?, ?, ?)";
    return connection.query(sql, [date, totalPrice, userName]);
};

const insertIntoProductSales = (productId, saleId, quantity, unitPrice) => {
    const sql = "INSERT INTO product_sales (product_id, sale_id, quantity, unit_price) VALUES (?, ?, ?, ?)";
    return connection.query(sql, [productId, saleId, quantity, unitPrice]);
};

export default {
    insertIntoSales,
    insertIntoProductSales
};
