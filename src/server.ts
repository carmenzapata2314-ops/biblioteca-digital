import 'dotenv/config';
import express    from 'express';
import { sequelize } from './config/database';
import { Autor, Libro, Usuario, Prestamo } from './models';
import { BibliotecaService } from './services/biblioteca.service';

const app     = express();
const PORT    = process.env.PORT ?? 3000;
const service = new BibliotecaService();

app.use(express.json());

// Listar libros activos
app.get('/libros', async (_req, res) => {
  const libros = await service.listarLibros();
  res.json({ success: true, data: libros });
});

// Registrar libro
app.post('/libros', async (req, res) => {
  const { autores, ...libroData } = req.body;
  const libro = await service.registrarLibro(libroData, autores);
  res.status(201).json({ success: true, data: libro });
});

// Registrar préstamo
app.post('/prestamos', async (req, res) => {
  const { libro_id, usuario_id, fecha_devolucion_esp } = req.body;
  const prestamo = await service.registrarPrestamo(libro_id, usuario_id, new Date(fecha_devolucion_esp));
  res.status(201).json({ success: true, data: prestamo });
});

// Registrar devolución
app.patch('/prestamos/:id/devolucion', async (req, res) => {
  const prestamo = await service.registrarDevolucion(parseInt(req.params.id));
  res.json({ success: true, data: prestamo });
});

// Préstamos activos
app.get('/prestamos/activos', async (_req, res) => {
  const prestamos = await service.prestamosActivos();
  res.json({ success: true, data: prestamos });
});

sequelize.sync({ alter: true }).then(() => {
  app.listen(PORT, () => {
    console.log(`\n🚀 Servidor: http://localhost:${PORT}`);
    console.log(`✅ Base de datos sincronizada\n`);
  });
});