// Configuración centralizada del servidor
export const TOKEN_SECRET = process.env.TOKEN_SECRET || "development-secret-key";
export const PORT = process.env.PORT || 4000;
export const CORS_ORIGIN = process.env.CORS_ORIGIN || "http://localhost:5173";