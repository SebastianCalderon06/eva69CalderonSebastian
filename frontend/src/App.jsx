import { useState, useEffect } from 'react';
import './App.css';

function App() {

  const [codigo, setCodigo] = useState('');
  const [cliente, setCliente] = useState('');
  const [categoria, setCategoria] = useState('');
  const [cantidad, setCantidad] = useState('');
  const [precio, setPrecio] = useState('');
  const [pedidos, setPedidos] = useState([]);
  const [mensaje, setMensaje] = useState('');

  const url = 'http://localhost:3000/pedidos';

  async function listarPedidos() {
    try {
      const respuesta = await fetch(url);

      if (!respuesta.ok) {
        throw new Error('Error al consultar pedidos');
      }

      const datos = await respuesta.json();
      setPedidos(datos);
    } catch (error) {
      setMensaje(error.message);
    }
  }

  useEffect(() => {
    listarPedidos();
  }, []);

  async function registrarPedido(e) {
    e.preventDefault();

    const pedido = {
      codigo: codigo,
      cliente: cliente,
      categoria: categoria,
      cantidad: Number(cantidad),
      precio_unitario: Number(precio)
    };

    try {
      const respuesta = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(pedido)
      });

      const datos = await respuesta.json();

      if (respuesta.ok) {
        setMensaje('Pedido registrado correctamente');

        setCodigo('');
        setCliente('');
        setCategoria('');
        setCantidad('');
        setPrecio('');

        listarPedidos();
      } else {
        setMensaje(datos.error);
      }

    } catch (error) {
      setMensaje('Error de conexión con el servidor');
    }
  }

  return (
    <div className="contenedor">

      <h1>Sistema de pedidos</h1>

      <h2>Registrar pedido</h2>

      <form onSubmit={registrarPedido}>

        <label>Código:</label>
        <input
          value={codigo}
          onChange={e => setCodigo(e.target.value)}
          placeholder="PED-123"
          required
        />

        <label>Cliente:</label>
        <input
          value={cliente}
          onChange={e => setCliente(e.target.value)}
          required
        />

        <label>Categoría:</label>
        <input
          value={categoria}
          onChange={e => setCategoria(e.target.value)}
          required
        />

        <label>Cantidad:</label>
        <input
          type="number"
          min="1"
          value={cantidad}
          onChange={e => setCantidad(e.target.value)}
          required
        />

        <label>Precio unitario:</label>
        <input
          type="number"
          min="0"
          step="any"
          value={precio}
          onChange={e => setPrecio(e.target.value)}
          required
        />

        <button type="submit">Registrar pedido</button>

      </form>

      <p>{mensaje}</p>

      <h2>Pedidos registrados</h2>

      <table>
        <thead>
          <tr>
            <th>Código</th>
            <th>Cliente</th>
            <th>Categoría</th>
            <th>Cantidad</th>
            <th>Precio</th>
            <th>Total</th>
            <th>Despacho</th>
            <th>Estado</th>
          </tr>
        </thead>

        <tbody>
          {pedidos.map(pedido => (
            <tr
              key={pedido.codigo}
              className={pedido.total > 500 ? 'alerta' : ''}
            >
              <td>{pedido.codigo}</td>
              <td>{pedido.cliente}</td>
              <td>{pedido.categoria}</td>
              <td>{pedido.cantidad}</td>
              <td>${pedido.precio_unitario.toFixed(2)}</td>
              <td>${pedido.total.toFixed(2)}</td>
              <td>{pedido.codigo_despacho}</td>
              <td>
                {pedido.total > 500
                  ? '⚠ Pedido superior a $500'
                  : 'Normal'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default App;