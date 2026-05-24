# Sistema de Biblioteca Digital

API REST para gestión de biblioteca digital construida con Node.js, Express y Sequelize ORM conectado a PostgreSQL (Supabase).

## Tecnologías
- Node.js + TypeScript
- Express.js
- Sequelize ORM
- PostgreSQL (Supabase)

## Instalación

```bash
npm install
```

## Configuración
Crea un archivo `.env` con:
```env
PORT=3000
DB_HOST=tu_host
DB_PORT=5432
DB_NAME=postgres
DB_USER=postgres
DB_PASSWORD=tu_password
```

## Ejecutar seed
```bash
npx ts-node src/services/seed.ts
```

## Ejecutar servidor
```bash
npm run dev
```

## Endpoints
| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | /libros | Listar libros activos con autores |
| POST | /libros | Registrar libro con autores |
| POST | /prestamos | Registrar préstamo |
| PATCH | /prestamos/:id/devolucion | Registrar devolución |
| GET | /prestamos/activos | Listar préstamos activos |