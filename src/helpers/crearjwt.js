import jwt from "jsonwebtoken";

export const generarjwt = (uid, name, role) => {
    const payload = { uid, name, role };

    return jwt.sign(payload, process.env.SECRET_JWT, { expiresIn: "1h" });
};
