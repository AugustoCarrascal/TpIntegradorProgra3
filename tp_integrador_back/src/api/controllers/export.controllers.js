/*============================
    Controladores exportacion
============================*/

import ExcelJS from "exceljs"; // Importamos ExcelJS
import ProductModel from "../models/product.models.js";

export const excelProducts = async (req, res) => {
    try {
        const [rows] = await ProductModel.selectAllProducts(); // Traemos todos los productos

        // Creamos un libro y hoja de ExcelJS
        const workbook = new ExcelJS.Workbook(); // Creamos un nuevo archivo de excel en memoria, "un libro"
        const worksheet = workbook.addWorksheet("Productos"); // Creamos una hoja de trabajo llamada "Productos"

        // Defimos las columnas de esta hoja
        worksheet.columns = [
            {header: "ID", key: "id", width: 5 },
            {header: "Nombre", key: "name", width: 40 },
            {header: "Precio", key: "price", width: 15 },
        ];


        // Agregamos los datos
        rows.forEach(row => worksheet.addRow(row)); // Vamos añadiendo fila por fila

        // Configuramos la cabecera HTTP para la descarga
        res.setHeader(
            "Content-Type",
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        );

        // Le indicamos al navegador que debe descargar el archivo en lugar d emostrarlo
        res.setHeader("Content-Disposition", "attachment; filename=products.xlsx");


        // Escribimos el contenido del libro Excel y esperamos a que se complete la escritura antes de continuar
        await workbook.xlsx.write(res);

        // Cerramos la conexion HTTP proporcionando una respuesta
        res.end();


    } catch (error) {
        console.log("Error exportando productos: ", error);

        res.status(500).json({
            message: "Error interno del servidor"
        });
    }
}