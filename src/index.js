import app from './app.js';
import { connectDB } from './db.js';
import { PORT } from './config.js';
import fs from 'fs';
import path from 'path';

// Asegurar que exista la carpeta uploads/ para Multer
const uploadsDir = path.join(process.cwd(), 'uploads');
if (!fs.existsSync(uploadsDir)) {
	fs.mkdirSync(uploadsDir, { recursive: true });
	console.log('Created uploads directory:', uploadsDir);
}

// Inicio del servidor: conectar DB y arrancar app
connectDB();
app.listen(PORT);
console.log(`Server is running on http://localhost:${PORT}`);
