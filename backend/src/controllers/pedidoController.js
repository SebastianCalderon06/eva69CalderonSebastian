import { pedidoService } from '../services/pedidoService.js';

export const pedidoController = {

    async registrar(req, res) {
        try {
            const pedido = await pedidoService.registrar(req.body);

            res.status(201).json(pedido);

        } catch (error) {
            const estado = error.estado || 500;

            res.status(estado).json({
                error: estado === 500
                    ? 'Error interno del servidor'
                    : error.message
            });
        }
    },

    async listar(req, res) {
        try {
            const pedidos = await pedidoService.listar();

            res.status(200).json(pedidos);

        } catch (error) {
            res.status(500).json({
                error: 'Error al consultar los pedidos'
            });
        }
    }
};