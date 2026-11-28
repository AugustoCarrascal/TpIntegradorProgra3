import SaleModel from "../models/sale.models.js";

export const createSale = async (req, res) => {
    try {
        const { date, total_price, products } = req.body;

        if (!date || !total_price || !Array.isArray(products) || products.length === 0) {
            return res.status(400).json({
                message: "Datos invalidos. Debes enviar fecha, precio total y productos."
            });
        }

        const [saleResult] = await SaleModel.insertIntoSales(
            date,
            total_price,
            req.session.user.name
        );
        const saleId = saleResult.insertId;

        for (const product of products) {
            await SaleModel.insertIntoProductSales(
                product.product_id,
                saleId,
                product.quantity,
                product.unit_price
            );
        }

        return res.status(201).json({
            message: "Venta registrada con exito.",
            saleId,
            date,
            userName: req.session.user.name
        });
    } catch (error) {
        console.error("Error registrando la venta:", error);
        return res.status(500).json({
            message: "Error interno del servidor."
        });
    }
};
