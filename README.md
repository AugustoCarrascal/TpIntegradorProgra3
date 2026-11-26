# TP Integrador

## Tablas de ventas

En phpMyAdmin, seleccioná la base `autoservicio_deportivo`, abrí la pestaña **SQL** y ejecutá este bloque una sola vez. La tabla `products` debe existir y usar InnoDB.

```sql
CREATE TABLE sales (
    id INT(11) NOT NULL AUTO_INCREMENT,
    `date` DATETIME NOT NULL,
    total_price DECIMAL(10,2) NOT NULL,
    user_name VARCHAR(100) NOT NULL,
    PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE product_sales (
    id INT(11) NOT NULL AUTO_INCREMENT,
    product_id INT(11) NOT NULL,
    sale_id INT(11) NOT NULL,
    quantity INT UNSIGNED NOT NULL,
    unit_price DECIMAL(10,2) NOT NULL,
    PRIMARY KEY (id),
    UNIQUE KEY uq_sale_product (sale_id, product_id),
    KEY idx_product_sales_product_id (product_id),
    CONSTRAINT fk_product_sales_sale
        FOREIGN KEY (sale_id) REFERENCES sales(id)
        ON UPDATE CASCADE ON DELETE CASCADE,
    CONSTRAINT fk_product_sales_product
        FOREIGN KEY (product_id) REFERENCES products(id)
        ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

`sales` guarda los datos generales de cada venta. `product_sales` relaciona cada venta con sus productos, cantidades y precios unitarios. Si un producto ya fue vendido, no se puede borrar físicamente; se puede desactivar con `active = 0`.
