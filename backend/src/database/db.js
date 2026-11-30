import sqlite3 from 'sqlite3';
import { fileURLToPath } from 'node:url';

const ruta = fileURLToPath(
    new URL('./pedidos.db', import.meta.url)
);

const db = new sqlite3.Database(ruta);

export function inicializarDB() {
    return new Promise((resolve, reject) => {
        db.run(`
            CREATE TABLE IF NOT EXISTS pedidos (
                codigo TEXT PRIMARY KEY NOT NULL,
                cliente TEXT NOT NULL,
                categoria TEXT NOT NULL,
                cantidad INTEGER NOT NULL CHECK(cantidad > 0),
                precio_unitario REAL NOT NULL CHECK(precio_unitario >= 0),
                total REAL NOT NULL CHECK(total >= 0),
                codigo_despacho TEXT NOT NULL,
                CHECK(substr(codigo, 4, 1) = '-')
            )
        `, (error) => {
            if (error) {
                reject(error);
            } else {
                console.log('Base de datos inicializada correctamente');
                resolve();
            }
        });
    });
}

export default db;