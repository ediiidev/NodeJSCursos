//uso con express
import express from "express";
const app = express();
// uso con fastify
import fastify from "fastify";
const appFastify = fastify();
//Variables de entorno
import "dotenv/config";
const port = process.env.PORT || 3000;
//JWT
import jwt from "jsonwebtoken";
const secretKey = process.env.SECRET_KEY;
//HTTP POST
import bodyParser from "body-parser";
app.use(bodyParser.json());
//app.use(bodyParser.urlencoded({ extended: true }));

//Importar el middleware de autenticacion
import { autenticacionMiddleware } from "./autenticacion.js";

//Metodo static para servir archivos estaticos
app.use(express.static("./publico")); //la ruta de los archivos estaticos

app.get("/", (req, res) => {
  const name = req.query.name || "World";
  console.log(`request from: JSON: ` + JSON.stringify(req.query));
  res.send(`Hello World! Welcome to Express.js!`);
});

app.get("/users", (req, res) => {
  const name = req.query.name || "World";
  res.send(`Hello ${name}! Welcome to the users page!`);
});

app.post("/users", (req, res) => {
  const name = req.body.name || "World";
  const email = req.body.email || "ejemplo@correo.com";
  console.log(`request from: JSON: ` + JSON.stringify(req.body));
  res.send(
    `Datos cargados exitosamente. Hello ${name}! This is a POST request. Your email is ${email}.`,
  );
});

app.get("/products", (req, res) => {
  const name = req.query.name || "World";
  const product = req.query.product || "products";
  res.send(`Hello ${name}! Welcome to the ${product} page!`);
});

app.get("/libros/:libroId/:pagina", (req, res) => {
  const libroId = req.params.libroId;
  const pagina = req.params.pagina;
  console.log(`request from: JSON: ` + JSON.stringify(req.params));
  res.send(`Libro ID: ${libroId}, Página: ${pagina}`);
});

//Creacion de un token JWT
app.post("/login", (req, res) => {
  const username = req.body.username;
  const password = req.body.password;
  if (username === "admin" && password === "admin") {
    const token = jwt.sign({ username }, secretKey, { expiresIn: "1h" });
    res.json({ token });
  } else {
    res.status(401).json({ message: "Las credenciales son invalidas" });
  }
});
//Validar autenticación con el middleware
app.get("/protected", autenticacionMiddleware, (req, res) => {
  res.json({ message: "Acceso concedido a la ruta protegida", user: req.user });
});
/*
appFastify.get("/usuarios", async (req, reply) => {
  const { name, lastname } = req.query;
  return "Hola " + name + " " + lastname + ", bienvenido a Fastify!";
});
appFastify.route({
  method: "GET",
  url: "/bienvenida",
  handler: async (req, reply) => {
    reply.send({ message: "Bienvenido a Fastify!" });
  },
});
appFastify.listen({ port: port }, (err) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }
  console.log(`Servidor Fastify escuchando en ${port}`);
});
*/

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
