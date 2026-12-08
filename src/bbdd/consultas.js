/**
 * Consultas SQL de la tabla `servicios`.
 *
 * Cada $1, $2... se reemplaza por los valores que recibe `pool.query()`.
 * Se guardan aqui para no escribir SQL dentro de los modelos.
 * @type {{ getAllServices: string, createAService: string, updateAService: string, deleteAServiceById: string }}
 */
export const servicioQueries = {
    /** Lista todos los servicios. */
    getAllServices: `SELECT * FROM servicios`,
    /** Crea un servicio ($1 = nombre, $2 = descripcion). */
    createAService: `INSERT INTO servicios (nombre , descripcion) VALUES($1, $2) RETURNING *`,
    /** Actualiza la descripcion ($1 = nueva descripcion, $2 = id). */
    updateAService: `UPDATE servicios SET descripcion =$1 WHERE id = $2 RETURNING *`,
    /** Elimina por id ($1 = id). */
    deleteAServiceById: `DELETE FROM servicios WHERE id = $1 RETURNING *`,
};

/**
 * Consultas SQL de la tabla `productos`.
 *
 * Cada $1, $2... se reemplaza por los valores que recibe `pool.query()`.
 * @type {{ getAllProducts: string, createAProducts: string, updateAProducts: string, deleteAProductsById: string }}
 */
export const productosQueries = {
    /** Lista todos los productos. */
    getAllProducts: `SELECT * FROM productos`,
    /**
     * Crea un producto ($1 = nombre, $2 = descripcion).
     * COALESCE significa: si $2 llega NULL, usa 'Sin descripción'
     * (es el mismo valor que tiene la columna como DEFAULT en la tabla).
     */
    createAProducts: `INSERT INTO productos (nombre , descripcion) VALUES($1, COALESCE($2, 'Sin descripción')) RETURNING *`,
    /** Actualiza la descripcion ($1 = nueva descripcion, $2 = id). */
    updateAProducts: `UPDATE productos SET descripcion =$1 WHERE id = $2 RETURNING *`,
    /** Elimina por id ($1 = id). */
    deleteAProductsById: `DELETE FROM productos WHERE id = $1  RETURNING *`,
};

export const usuariosQueries = {
    createUsers: `INSERT INTO users (name, email, password) VALUES ( $1 , $2, $3) RETURNING id, name, email`,
    loginUsers: `SELECT * FROM users WHERE email = $1`,
};

export const uploadQueries = {
    createUpload: `INSERT INTO uploads (filename, originalname, mimetype, size, nombre, descripcion) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
};
