import { fileURLToPath } from 'node:url';

const DEFAULT_PORT = 3000;

export const env = {
    port: Number(process.env.PORT) || DEFAULT_PORT,
    dataFile: fileURLToPath(new URL('../../data/movies.json', import.meta.url)),
};