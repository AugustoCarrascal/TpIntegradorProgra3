/*============================
    Modelos usuario
============================*/

import connection from "../database/db.js";


const selectUserByEmail = (email) => {
    const sql = "SELECT id, name, email, password_hash, role FROM users WHERE email = ? LIMIT 1";
    return connection.query(sql, [email]);
}

const insertUser = (name, email, passwordHash, role = "cliente") => {
    const sql = "INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)";
    return connection.query(sql, [name, email, passwordHash, role]);
}

export default {
    selectUserByEmail,
    insertUser
}