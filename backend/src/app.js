import express from 'express';
import morgan from 'morgan';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';

export function createApp() {
    const app = express();
    
    app.use(morgan('dev'));
    app.use(express.json());

    app.use(notFoundHandler);
    app.use(errorHandler);

    return app;
}