import express from 'express';
import morgan from 'morgan';

const app = express();

app.use(morgan('dev'));

export default app;

//Se configura el puerto para la aplicación y se exporta para ser usado en index.js