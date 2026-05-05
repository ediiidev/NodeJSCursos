import jwt from "jsonwebtoken";

const secretKey = process.env.SECRET_KEY;
export const autenticacionMiddleware = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    const decoded = jwt.verify(token, secretKey);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Autenticación fallida" });
  }
};
