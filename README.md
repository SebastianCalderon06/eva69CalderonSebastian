# Sistema de pedidos de una distribuidora

## Autor

Sebastián Calderón

## Descripción

Aplicación web que permite registrar y consultar pedidos de una
distribuidora. El sistema calcula automáticamente el total y el
código de despacho mediante reglas de negocio en el servidor.


## Ejecución del backend

cd backend
npm install
npm start


El servidor funciona en http://localhost:3000


## Ejecución del frontend

cd frontend
npm install
npm run dev

Abrir http://localhost:5173

## Reglas de negocio

- El total se calcula multiplicando cantidad por precio unitario.
- Si la cantidad supera 10, se aplica un descuento del 10%.
- Si la categoría comienza con vocal, se descuentan $15.
- El total mínimo es $0.
- El total se redondea a dos decimales.
- El código debe tener un guion en la cuarta posición.
- No se permiten códigos duplicados.
- El código de despacho se genera automáticamente.
- Los pedidos superiores a $500 presentan una advertencia naranja.

## Pruebas de verificación

| Prueba | Resultado esperado |
|--------|-------------------|
| Pedido PED-123 del enunciado | Total $525 |
| Código de despacho PED-123 | PED92 |
| Código duplicado | Rechazado |
| Cantidad negativa | Rechazada |
| Total inferior a cero | Total $0 |
| Pedido superior a $500 | Advertencia naranja |
| Reinicio del servidor | Datos conservados |
| Registro desde React | Actualización sin recargar |
