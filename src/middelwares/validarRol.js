export const validarRol =
    (...roles) =>
    (req, resp, next) => {
        try {
            if (!req.user) {
                return resp.status(500).json({
                    ok: false,
                    msg: "Se requiere verificar el rol sin validar el token primero",
                });
            }

            if (!roles.includes(req.user.role))
                return resp.status(403).json({
                    ok: false,
                    msg: `No tienes permisos. Se requiere uno de estos roles: ${roles.join(", ")}`,
                });

            next();
        } catch (error) {
            console.log(error);
            return resp.status(500).json({
                ok: false,
                msg: "Error al verificar el rol del usuario",
            });
        }
    };
