import { Pool } from "pg";

/**
 * Construye las opciones de conexion segun el entorno.
 *
 * - En la nube (Render) se define `DATABASE_URL`, que ya incluye host,
 *   usuario, contrasena y nombre de la base. Render usa certificados
 *   propios (self-signed), por eso se aceptan con `rejectUnauthorized: false`.
 * - En local se usan las variables DB_* del archivo `.env`.
 *
 * @returns {import("pg").PoolConfig}
 */
// function opcionesConexion() {
//     if (process.env.DATABASE_URL) {
//         return {
//             connectionString: process.env.DATABASE_URL,
//             ssl:
//                 process.env.DB_SSL === "disable"
//                     ? false
//                     : { rejectUnauthorized: false },
//         };
//     }

//     return {
//         user: process.env.DB_USER || "postgres",
//         host: process.env.DB_HOST || "127.0.0.1",
//         database: process.env.DB_NAME,
//         password: process.env.DB_PASSWORD,
//         port: Number(process.env.DB_PORT) || 5432,xº
//     };
// }


function opcionesConexion() {
    if (process.env.DATABASE_URL) {
        return {
            connectionString: process.env.DATABASE_URL,
            ssl:
                process.env.DB_SSL === "disable"
                    ? false
                    : { rejectUnauthorized: false },
        };
    }

    return {
        user: process.env.DB_USER || "postgres",
        host: process.env.DB_HOST || "127.0.0.1",
        database: process.env.DB_NAME,
        password: process.env.DB_PASSWORD,
        port: Number(process.env.DB_PORT) || 5432,
    };
}



/**
 * Pool de conexiones a PostgreSQL.
 *
 * Un "pool" reutiliza un grupo de conexiones abiertas en lugar de abrir
 * una nueva en cada consulta.
 *
 * @type {import("pg").Pool}
 */
export const pool = new Pool(opcionesConexion());

