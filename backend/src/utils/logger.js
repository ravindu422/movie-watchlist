import { styleText } from 'node:util';

export const logger = {
    success(message) {
        console.log(styleText('green', message));
    },
    warn(message) {
        console.warn(styleText('yellow', message));
    },
    error(message) {
        console.error(styleText('red', message), ...details);
    },
    system(message) {
        console.log(styleText('magenta', message));
    }
};