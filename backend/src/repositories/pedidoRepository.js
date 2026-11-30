import db from '../database/db.js';

export const pedidoRepository = {

    crear(pedido) {
        return new Promise((resolve, reject) => {
            const sql = `
                INSERT INTO pedidos (
                    codigo,
                    cliente,
                    categoria,
                    cantidad,
                    precio_unitario,
                    total,
                    codigo_despacho
                ) VALUES (?, ?, ?, ?, ?, ?, ?)
            `;

            const valores = [
                pedido.codigo,
                pedido.cliente,
                pedido.categoria,
                pedido.cantidad,
                pedido.precio_unitario,
                pedido.total,
                pedido.codigo_despacho
            ];

            db.run(sql, valores, function (error) {
                if (error) {
                    reject(error);
                } else {
                    resolve(pedido);
                }
            });
        });
    },

    listar() {
        return new Promise((resolve, reject) => {
            db.all('SELECT * FROM pedidos', [], (error, filas) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(filas);
                }
            });
        });
    },

    buscarPorCodigo(codigo) {
        return new Promise((resolve, reject) => {
            db.get(
                'SELECT * FROM pedidos WHERE codigo = ?',
                [codigo],
                (error, fila) => {
                    if (error) {
                        reject(error);
                    } else {
                        resolve(fila);
                    }
                }
            );
        });
    }
};