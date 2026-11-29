import connection from "../database/db.js";
import SaleModel from "../models/sale.models.js";

const FECHA_VALIDA = /^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}:\d{2}$/;

export const createSale = async (req, res) => {
    const { date, products } = req.body ?? {};
    const userName = req.session.user.name;

    if (typeof date !== "string" || !FECHA_VALIDA.test(date) || !Array.isArray(products) || products.length === 0) {
        return res.status(400).json({ message: "Datos invalidos. Debes enviar fecha y productos." });
    }

    // Unimos productos repetidos (la tabla tiene UNIQUE sale_id + product_id)
    const cantidades = new Map();
    for (const item of products) {
        const productId = Number(item?.product_id);
        const quantity = Number(item?.quantity);
        if (!Number.isInteger(productId) || productId <= 0 || !Number.isInteger(quantity) || quantity <= 0) {
            return res.status(400).json({ message: "Producto o cantidad invalidos." });
        }
        cantidades.set(productId, (cantidades.get(productId) ?? 0) + quantity);
    }

    const db = await connection.getConnection();
    try {
        await db.beginTransaction();

        const [rows] = await SaleModel.selectProductsForSale([...cantidades.keys()], db);

        if (rows.length !== cantidades.size) {
            await db.rollback();
            return res.status(400).json({ message: "Alguno de los productos no existe." });
        }

        const inactivo = rows.find((p) => Number(p.active) !== 1);
        if (inactivo) {
            await db.rollback();
            return res.status(409).json({ message: `El producto "${inactivo.name}" no esta disponible.` });
        }

        let totalCents = 0;
        for (const p of rows) {
            totalCents += Math.round(Number(p.price) * 100) * cantidades.get(p.id);
        }
        const total = (totalCents / 100).toFixed(2);
        const fecha = date.replace("T", " ");

        const [saleResult] = await SaleModel.insertIntoSales(fecha, total, userName.trim(), db);
        const saleId = saleResult.insertId;

        for (const p of rows) {
            await SaleModel.insertIntoProductSales(p.id, saleId, cantidades.get(p.id), p.price, db);
        }

        await db.commit();

        return res.status(201).json({
            message: "Venta registrada con exito.",
            saleId,
            date: fecha,
            userName: userName.trim(),
            total
        });
    } catch (error) {
        await db.rollback();
        console.error("Error registrando la venta:", error);
        return res.status(500).json({ message: "Error interno del servidor." });
    } finally {
        db.release();
    }
};