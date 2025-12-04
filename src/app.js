import dotenv from 'dotenv';
dotenv.config({ path: '.env-example' });

import express from "express";
import cors from "cors";
import usersRouter from "./routes/users.routes.js";
import productsRouter from "./routes/products.routes.js";
import authRouter from "./routes/auth.routes.js";

const app = express();
app.use(express.json());
app.use(cors());

app.use(["/users", "/usuarios"], usersRouter);
app.use(["/products", "/productos"], productsRouter);
app.use(authRouter);

app.use((req, res) => {
  res.status(404).json({ error: "ruta no encontrada" });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`http://localhost:${PORT}`));
