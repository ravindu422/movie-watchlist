import { createApp } from "./app.js";
import { env } from "./config/env.js";
import { logger } from "./utils/logger.js";

const app = createApp();

app.listen(env.port, (error) => {
    if (error) {
        throw error;
    }

    logger.success(`Server is running on http://localhost:${env.port}`);
})