import { createApp } from "./app.js";
import { env } from "./config/env.js";
import { logger } from "./utils/logger.js";

const SHUTDOWN_TIMEOUT_MS = 10_000;

const app = createApp();

const server = app.listen(env.port, (error) => {
    if (error) {
        throw error;
    }

    logger.success(`Server is running on http://localhost:${env.port}`);
});

function shutdown(signal) {
    logger.system(`${signal} recieved. Shutting down.`);

    server.close(() => {
        logger.success('Server closed');
    });

    setTimeout(() => {
        logger.error('Shutting timed out. Forcing exit.');
        process.exit(1);
    }, SHUTDOWN_TIMEOUT_MS).unref();
}

process.once('SIGINT', shutdown);
process.once('SIGTERM', shutdown);