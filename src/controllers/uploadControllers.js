import { uploadModel } from "../models/uploadModels.js";
//ruta para subir
export const subirArchivo = async (req, resp) => {
    try {
        if (!req.file) {
            return resp.status(400).json({
                ok: false,
                msg: "No se ha subido ningún archivo",
            });
        }

        const { filename, originalname, mimetype, size } = req.file;
        const { nombre, descripcion } = req.body;

        const nuevoUpload = await uploadModel.createUpload(
            filename,
            originalname,
            mimetype,
            size,
            nombre,
            descripcion,
        );

        return resp.status(201).json({
            ok: true,
            msg: "Archivo subido correctamente",
            upload: nuevoUpload,
        });
    } catch (error) {
        console.error(error);
        return resp.status(500).json({
            ok: false,
            msg: "Error al subir el archivo",
        });
    }
};
