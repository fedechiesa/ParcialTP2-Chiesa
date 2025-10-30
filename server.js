import express from 'express';
import RouterNumeros from './router/numeros.js';

const app = express();

app.use(express.json());
app.use(express.static('public'));

const routerNumeros = new RouterNumeros();
app.use('/numeros', routerNumeros.start());

const PORT = 8080;
const server = app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`)
});

server.on('error', (err) => console.error('Servidor en error:', err));

