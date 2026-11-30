import { Router } from 'express';
import { pedidoController } from '../controllers/pedidoController.js';

const router = Router();

router.post('/', pedidoController.registrar);
router.get('/', pedidoController.listar);

export default router;