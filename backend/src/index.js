import express from 'express';
import cors from 'cors';
import { inicializarDB } from './database/db.js';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        mensaje: 'API Sistema de Pedidos funcionando'
    });
});

inicializarDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Servidor en http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error('Error de base de datos:', error);
        process.exit(1);
    });