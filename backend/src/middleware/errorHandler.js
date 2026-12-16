export function notFoundHandler(req, res) {
    res.status(404).json({
        message: `Route not found: ${req.method} ${req.originalUrl}`,
    });
}

export function errorHandler(error, req, res, next) {
    const status = error.status || 500;
    const isServerError = status >= 500;

    if (isServerError) {
        console.error(error);
    }

    res.status(status).json({
        message: isServerError ? 'Something went wrong on the server': error.message,
    })
}