import express from 'express';
import cors from 'cors';
import { inicializarDB } from './database/db.js';
import pedidoRoutes from './routes/pedidoRoutes.js';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        mensaje: 'API Sistema de Pedidos funcionando'
    });
});

app.use('/pedidos', pedidoRoutes);

app.use((error, req, res, next) => {
    if (error.type === 'entity.parse.failed') {
        return res.status(400).json({
            error: 'JSON inválido'
        });
    }

    res.status(500).json({
        error: 'Error interno del servidor'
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