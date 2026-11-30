import { pedidoRepository } from '../repositories/pedidoRepository.js';

function errorNegocio(mensaje, estado = 400) {
    const error = new Error(mensaje);
    error.estado = estado;
    return error;
}

export const pedidoService = {

    async registrar(datos) {

        const {
            codigo,
            cliente,
            categoria,
            cantidad,
            precio_unitario
        } = datos;

        // Validar los campos

        if (
            typeof codigo !== 'string' ||
            codigo.trim() === ''
        ) {
            throw errorNegocio('El código es obligatorio');
        }

        if (
            codigo.length < 4 ||
            codigo.charAt(3) !== '-'
        ) {
            throw errorNegocio(
                'El código debe contener un guion en la cuarta posición'
            );
        }

        if (
            typeof cliente !== 'string' ||
            cliente.trim() === ''
        ) {
            throw errorNegocio('El cliente es obligatorio');
        }

        if (
            typeof categoria !== 'string' ||
            categoria.trim() === ''
        ) {
            throw errorNegocio('La categoría es obligatoria');
        }

        if (!Number.isInteger(cantidad) || cantidad <= 0) {
            throw errorNegocio(
                'La cantidad debe ser un entero mayor que cero'
            );
        }

        if (
            typeof precio_unitario !== 'number' ||
            !Number.isFinite(precio_unitario) ||
            precio_unitario < 0
        ) {
            throw errorNegocio(
                'El precio unitario debe ser un número no negativo'
            );
        }

        // Verificar código duplicado

        const existente = await pedidoRepository
            .buscarPorCodigo(codigo);

        if (existente) {
            throw errorNegocio(
                'El código del pedido ya existe',
                409
            );
        }

        // Calcular total

        const base = cantidad * precio_unitario;

        if (!Number.isFinite(base)) {
            throw errorNegocio('El total excede el valor permitido');
        }

        let total = base;

        // Descuento del 10%

        if (cantidad > 10) {
            total -= base * 0.10;
        }

        // Descuento adicional por vocal

        if (/^[aeiouáéíóú]/i.test(categoria.trim())) {
            total -= 15;
        }

        // Total mínimo y redondeo

        total = Math.max(0, total);
        total = Number(total.toFixed(2));

        // Generar código de despacho

        const primerosCaracteres = codigo.substring(0, 3);
        const longitudCliente = cliente.trim().length;
        const ultimoDigito = cantidad % 10;

        const codigo_despacho =
            primerosCaracteres +
            longitudCliente +
            ultimoDigito;

        const pedido = {
            codigo,
            cliente: cliente.trim(),
            categoria: categoria.trim(),
            cantidad,
            precio_unitario,
            total,
            codigo_despacho
        };

        // Guardar únicamente después de validar

        try {
            return await pedidoRepository.crear(pedido);
        } catch (error) {
            if (error.code === 'SQLITE_CONSTRAINT' &&
                error.message.includes('UNIQUE')) {
                throw errorNegocio(
                    'El código del pedido ya existe',
                    409
                );
            }

            throw error;
        }
    },

    async listar() {
        return await pedidoRepository.listar();
    }
};