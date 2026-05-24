import { sequelize } from '../config/database';
import { Autor, Libro, Usuario, Prestamo } from '../models';

async function seed() {
  await sequelize.sync({ force: true });
  console.log('✓ Tablas creadas');

  const autores = await Autor.bulkCreate([
    { nombre: 'Gabriel', apellido: 'García Márquez', nacionalidad: 'Colombiana' },
    { nombre: 'Isabel',  apellido: 'Allende',        nacionalidad: 'Chilena' },
    { nombre: 'Jorge',   apellido: 'Luis Borges',    nacionalidad: 'Argentina' },
  ]);
  console.log('✓ Autores creados');

  const libros = await Libro.bulkCreate([
    { titulo: 'Cien años de soledad',    isbn: '978-0-06-088328-7', anio_publicacion: 1967, copias_disponibles: 3 },
    { titulo: 'La casa de los espíritus', isbn: '978-0-553-38380-1', anio_publicacion: 1982, copias_disponibles: 2 },
    { titulo: 'Ficciones',               isbn: '978-0-8021-3030-8', anio_publicacion: 1944, copias_disponibles: 2 },
    { titulo: 'El amor en los tiempos',  isbn: '978-0-307-38987-6', anio_publicacion: 1985, copias_disponibles: 1 },
    { titulo: 'El Aleph',                isbn: '978-0-14-028680-2', anio_publicacion: 1949, copias_disponibles: 2 },
  ]);
  console.log('✓ Libros creados');

  await (libros[0] as any).setAutors([autores[0].id]);
  await (libros[1] as any).setAutors([autores[1].id]);
  await (libros[2] as any).setAutors([autores[2].id]);
  await (libros[3] as any).setAutors([autores[0].id]);
  await (libros[4] as any).setAutors([autores[2].id]);

  const usuarios = await Usuario.bulkCreate([
    { nombre: 'Carmen Moreno', email: 'carmen@email.com',  activo: true },
    { nombre: 'Juan Pérez',    email: 'juan@email.com',    activo: true },
    { nombre: 'María López',   email: 'maria@email.com',   activo: true },
  ]);
  console.log('✓ Usuarios creados');

  await Prestamo.bulkCreate([
    {
      libro_id: libros[0].id, usuario_id: usuarios[0].id,
      fecha_prestamo: new Date(), fecha_devolucion_esp: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    },
    {
      libro_id: libros[1].id, usuario_id: usuarios[1].id,
      fecha_prestamo: new Date(), fecha_devolucion_esp: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    },
  ]);
  console.log('✓ Préstamos creados');
  console.log('\n✅ Seed completado!');
  process.exit(0);
}

seed().catch(console.error);