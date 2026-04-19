# DNA Pattern Search Engine 🧬

Un motor de búsqueda de patrones en secuencias de ADN con interfaz web moderna. Implementa dos algoritmos eficientes (KMP y Rabin-Karp) para buscar patrones de texto en archivos CSV de gran tamaño.

## 🎯 Características

- **Búsqueda avanzada de patrones**: Implementa algoritmos KMP y Rabin-Karp en C++
- **Carga de archivos CSV**: Procesa archivos con secuencias de ADN
- **Opciones de solapamiento**: Permite buscar coincidencias solapadas o no solapadas
- **Autenticación segura**: Login/Register con JWT y bcrypt
- **Historial de búsquedas**: Guarda resultados en MongoDB
- **Interfaz moderna**: Diseño responsivo con React + Tailwind CSS

## 💻 Tech Stack

**Frontend:**

- React 19
- Vite
- Tailwind CSS
- React Router
- Axios
- React Hook Form

**Backend:**

- Node.js + Express
- MongoDB + Mongoose
- JWT para autenticación
- Multer para carga de archivos

**Algoritmos:**

- C++ (KMP y Rabin-Karp)
- Compilado para macOS/Linux

## 📋 Requisitos

- Node.js (v18+)
- npm
- g++ (para compilar el motor C++)
- Conexión a internet (MongoDB Atlas)

## 🚀 Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/tu-usuario/DNA-Pattern-Search.git
cd DNA-Pattern-Search
```

### 2. Instalar dependencias del Backend

```bash
npm install
```

### 3. Instalar dependencias del Frontend

```bash
cd client
npm install
cd ..
```

### 4. Configurar variables de entorno

Crea un archivo `.env` en la raíz del proyecto (no se sube a GitHub):

```bash
MONGODB_URI=mongodb+srv://tu-usuario:tu-contraseña@cluster0.xxxxx.mongodb.net/?appName=Cluster0
TOKEN_SECRET=tu-clave-secreta-aqui
PORT=4000
CORS_ORIGIN=http://localhost:5173
```

Ver `.env.example` para referencia.

### 5. Compilar el motor C++

```bash
g++ cpp_src/main.cpp -o src/bin/motor_busqueda
```

## 🏃 Ejecutar el Proyecto

### Terminal 1 - Backend (Puerto 4000)

```bash
npm run dev
```

### Terminal 2 - Frontend (Puerto 5173)

```bash
cd client
npm run dev
```

Luego abre: **http://localhost:5173**

## 💡 Cómo Usar

1. **Registrarse o Iniciar Sesión** en la aplicación
2. **Ir a la sección de Búsqueda**
3. **Seleccionar un archivo CSV** con secuencias de ADN
4. **Ingresar el patrón a buscar** (ej: "AGACGCACTGGGCG")
5. **Elegir el algoritmo**: KMP o Rabin-Karp
6. **Configurar solapamiento** (sí/no)
7. **Hacer clic en "Buscar"**
8. **Ver resultados**: Posiciones encontradas y tiempo de ejecución

## 📁 Estructura del Proyecto

```
MERN-CSV MACOS/
├── src/                      # Backend (Node.js)
│   ├── controllers/          # Lógica de negocio
│   ├── models/               # Esquemas MongoDB
│   ├── routes/               # Rutas API
│   ├── bin/
│   │   └── motor_busqueda    # Ejecutable C++ compilado
│   ├── config.js             # Configuración centralizada
│   ├── app.js                # Express app
│   └── index.js              # Punto de entrada
│
├── client/                   # Frontend (React + Vite)
│   ├── src/
│   │   ├── components/       # Componentes React
│   │   ├── pages/            # Páginas
│   │   ├── context/          # Context API
│   │   └── api/              # Llamadas HTTP
│   └── package.json
│
├── cpp_src/
│   └── main.cpp              # Código fuente C++ (algoritmos)
│
├── .env.example              # Variables de ejemplo
├── .gitignore                # Archivos a ignorar
└── README.md                 # Este archivo
```

## 🔐 Seguridad

- ✅ Variables sensibles en `.env` (no se suben a GitHub)
- ✅ Contraseñas hasheadas con bcrypt
- ✅ Autenticación con JWT
- ✅ CORS configurado
- ✅ Validación de entrada con Zod

## 📊 API Endpoints

### Autenticación

- `POST /api/auth/register` - Registrar nuevo usuario
- `POST /api/auth/login` - Iniciar sesión
- `GET /api/verify` - Verificar token

### Búsqueda

- `POST /api/search/upload-csv` - Procesar búsqueda en CSV
- `GET /api/tasks` - Ver historial de búsquedas

## 🎓 Algoritmos Implementados

### KMP (Knuth-Morris-Pratt)

- Complejidad: O(n + m)
- Uso: Búsquedas eficientes sin caracteres especiales
- Ventaja: Predecible y rápido

### Rabin-Karp

- Complejidad promedio: O(n + m)
- Uso: Búsquedas múltiples o con patrones grandes
- Ventaja: Paralelizable

## 🧪 Archivos de Prueba

En `src/bin/` hay archivos CSV de ejemplo:

- `prueba.csv` - Pequeño (para pruebas rápidas)
- `dataset_carga.csv` - Grande (para benchmarking)

## 🐛 Troubleshooting

### Error: "motor_busqueda not found"

```bash
g++ cpp_src/main.cpp -o src/bin/motor_busqueda
```

### Error: "Cannot find module"

```bash
npm install
cd client && npm install
```

### MongoDB Connection Error

Verifica que:

- Tu IP esté permitida en MongoDB Atlas
- `MONGODB_URI` sea correcta en `.env`
- Tengas conexión a internet

## 🚀 Deployment

Para desplegar en producción (Render, Vercel, Railway):

1. Agrega variables de entorno en el panel del hosting
2. Ejecuta `npm install` en el servidor
3. Compila el C++: `g++ cpp_src/main.cpp -o src/bin/motor_busqueda`
4. Inicia con: `npm start` (agrega script en package.json)

## 📝 Licencia

MIT

## 👨‍💻 Autor

Fabián Maquen

## 🤝 Contacto

- GitHub: [@tu-usuario](https://github.com/tu-usuario)
- Email: fab.maquen17@gmail.com

---

⭐ Si te fue útil, ¡deja una estrella!
