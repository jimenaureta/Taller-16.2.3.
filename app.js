// ===============================================
//   CRUD BÁSICO CON NODEJS Y EXPRESS
// ===============================================
// Autor: Jimena
// Descripción: Servidor básico para gestionar un listado de personas
// con operaciones GET, POST, PUT y DELETE
// ===============================================

// 1️⃣ Importación de dependencias
const express = require("express"); // Importa ExpressJS
const app = express(); // Crea una instancia de ExpressJS
const port = 3000; // Puerto del servidor

// 2️⃣ Middlewares
// Permite analizar cuerpos en formato JSON (para POST y PUT con Body → raw → JSON)
app.use(express.json());

// Permite analizar datos enviados desde formularios (x-www-form-urlencoded)
app.use(express.urlencoded({ extended: true }));

// 3️⃣ Datos iniciales
// Asegúrate de que la ruta sea correcta: si el archivo people.json está dentro de /json/
const people = require("./json/people.json");

// 4️⃣ Rutas
// --------------------------------------------------------
// GET / → Mensaje de bienvenida
// --------------------------------------------------------
app.get("/", (req, res) => {
  res.send("<h1>Bienvenid@ al servidor</h1>");
});

// --------------------------------------------------------
// GET /people → Devuelve todo el listado
// --------------------------------------------------------
app.get("/people", (req, res) => {
  console.log("GET /people → listado completo enviado");
  res.json(people);
});

// --------------------------------------------------------
// GET /people/:index → Devuelve una persona por índice
// --------------------------------------------------------
app.get("/people/:index", (req, res) => {
  const index = Number(req.params.index);
  if (!Number.isInteger(index) || index < 0 || index >= people.length) {
    console.log("GET /people/:index → índice fuera de rango");
    return res.status(404).json({ error: "Índice fuera de rango" });
  }
  console.log(`GET /people/${index} → persona encontrada`);
  res.json(people[index]);
});

// --------------------------------------------------------
// POST /people → Agrega una nueva persona
// --------------------------------------------------------
app.post("/people", (req, res) => {
  console.log("POST /people → BODY RECIBIDO:", req.body);

  // Verifica que el cuerpo no esté vacío
  if (!req.body || Object.keys(req.body).length === 0) {
    console.log("POST /people → cuerpo vacío");
    return res.status(400).json({ error: "El cuerpo de la petición está vacío" });
  }

  // Agregar persona al array
  people.push(req.body);
  console.log("POST /people → persona agregada correctamente");
  res.json(req.body);
});

// --------------------------------------------------------
// PUT /people/:index → Actualiza una persona existente
// --------------------------------------------------------
app.put("/people/:index", (req, res) => {
  const index = Number(req.params.index);

  if (!Number.isInteger(index) || index < 0 || index >= people.length) {
    console.log("PUT /people/:index → índice fuera de rango");
    return res.status(404).json({ error: "Índice fuera de rango" });
  }

  if (!req.body || Object.keys(req.body).length === 0) {
    console.log("PUT /people/:index → cuerpo vacío");
    return res.status(400).json({ error: "El cuerpo de la petición está vacío" });
  }

  // Reemplaza completamente la persona del índice indicado
  people[index] = req.body;
  console.log(`PUT /people/${index} → persona actualizada`, people[index]);
  res.json(people[index]);
});

// --------------------------------------------------------
// DELETE /people/:index → Elimina una persona
// --------------------------------------------------------
app.delete("/people/:index", (req, res) => {
  const index = Number(req.params.index);

  if (!Number.isInteger(index) || index < 0 || index >= people.length) {
    console.log("DELETE /people/:index → índice fuera de rango");
    return res.status(404).json({ error: "Índice fuera de rango" });
  }

  // Elimina y devuelve el elemento borrado
  const [removed] = people.splice(index, 1);
  console.log(`DELETE /people/${index} → persona eliminada`, removed);
  res.json(removed);
});

// --------------------------------------------------------
// Servidor en ejecución
// --------------------------------------------------------
app.listen(port, () => {
  console.log(`✅ Servidor corriendo en http://localhost:${port}`);
});