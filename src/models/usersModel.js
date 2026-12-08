import { pool } from "../config/db-connect.js";
import { usuariosQueries } from "../bbdd/consultas.js";

export const usuariosModel = {
    async createUsers(name, email, password) {
        try {
            const query = usuariosQueries.createUsers;
            const resp = await pool.query(query, [name, email, password]);
            return resp.rows[0];
        } catch (error) {
            console.log(error);
            throw error;
        }
    },

    async loginUsers (email) {
        try {
            const query = usuariosQueries.loginUsers;
            const resp = await pool.query(query, [email]);
            return resp.rows[0];
        } catch (error) {
            console.log(error);
            throw error;
        }
    },


    
};
