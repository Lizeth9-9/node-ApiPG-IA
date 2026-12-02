import { Pool } from "pg";

/**
 * Pool de conexiones a PostgreSQL.
 *
 * Un "pool" reutiliza un grupo de conexiones abiertas en lugar de abrir
 * una nueva en cada consulta. Los datos de conexion se leen del archivo
 * `.env` (variables DB_*).
 *
 * @type {import("pg").Pool}
 */
export const pool = new Pool({
    user: "postgres",
    host: process.env.DB_HOST || "127.0.0.1",
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: Number(process.env.DB_PORT) || 5432,
});
