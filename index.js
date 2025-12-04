import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import productsRouter from './src/routes/products.routes.js';
import authRouter from './src/routes/auth.routes.js';


dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;


app.use(cors()); 
app.use(bodyParser.json()); 
app.use(productsRouter);
app.use(authRouter);


app.get('/', (req, res) => {
  res.json({ message: 'API REST funcionando correctamente.' });
});


app.use((req, res, next) => {
  res.status(404).json({ error: 'La ruta solicitada no existe.' });
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en puerto ${PORT}`);
});
