import { uploadQueries } from "../bbdd/consultas.js";
import { pool } from "../config/db-connect.js";

export const uploadModel = {
    async createUpload(
        filename,
        originalname,
        mimetype,
        size,
        nombre,
        descripcion,
    ) {
        try {
            const query = uploadQueries.createUpload;
            const resp = await pool.query(query, [
                filename,
                originalname,
                mimetype,
                size,
                nombre,
                descripcion,
            ]);
            return resp.rows[0];
        } catch (error) {
            console.log(error);
            throw error;
        }
    },
};
