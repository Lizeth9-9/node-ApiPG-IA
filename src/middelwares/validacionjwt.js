import jwt from "jsonwebtoken";

export const validacionjwt = (req, resp, next) => {
    try {
        const headerAuth = req.header("Authorization");

        // console.log(headerAuth);
        const token =
            req.cookies?.token ||
            (headerAuth?.startsWith("Bearer ")
                ? headerAuth.split(" ")[1]
                : null);

        if (!token)
            return resp.status(401).json({
                ok: false,
                msg: "No se encuentra token",
            });

        const { uid, name, role } = jwt.verify(token, process.env.SECRET_JWT);

        req.user = { uid, name, role }; //el controlador lo leera y validaa
        next();
    } catch (error) {
        return resp.status(401).json({
            ok: false,
            msg: "Token no válido",
        });
    }
};
