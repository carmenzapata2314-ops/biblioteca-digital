import { sequelize }  from '../config/database';
import { Libro, Autor, Usuario, Prestamo } from '../models';

export class BibliotecaService {

  // R4.1 - Registrar libro con autores
  async registrarLibro(libroData: any, autorIds: number[]) {
    const libro = await Libro.create(libroData);
    await (libro as any).setAutors(autorIds);
    return libro;
  }

  // R4.2 - Listar libros activos con autores
  async listarLibros() {
    return Libro.findAll({
      where: { activo: true },
      include: [{ model: Autor, through: { attributes: [] } }],
    });
  }

  // R4.3 - Registrar préstamo con transacción
  async registrarPrestamo(libroId: number, usuarioId: number, fechaDevEsp: Date) {
    return sequelize.transaction(async (t) => {
      const libro = await Libro.findByPk(libroId, { transaction: t, lock: true });

      if (!libro) throw new Error('Libro no encontrado');
      if (libro.copias_disponibles <= 0) throw new Error('No hay copias disponibles');

      await libro.update(
        { copias_disponibles: libro.copias_disponibles - 1 },
        { transaction: t }
      );

      return Prestamo.create({
        libro_id:             libroId,
        usuario_id:           usuarioId,
        fecha_prestamo:       new Date(),
        fecha_devolucion_esp: fechaDevEsp,
      }, { transaction: t });
    });
  }

  // R4.4 - Registrar devolución con transacción
  async registrarDevolucion(prestamoId: number) {
    return sequelize.transaction(async (t) => {
      const prestamo = await Prestamo.findByPk(prestamoId, { transaction: t });
      if (!prestamo) throw new Error('Préstamo no encontrado');

      const libro = await Libro.findByPk(prestamo.libro_id, { transaction: t, lock: true });
      if (!libro) throw new Error('Libro no encontrado');

      await prestamo.update({ fecha_devolucion_real: new Date() }, { transaction: t });
      await libro.update(
        { copias_disponibles: libro.copias_disponibles + 1 },
        { transaction: t }
      );

      return prestamo;
    });
  }

  // R4.5 - Préstamos activos
  async prestamosActivos() {
    return Prestamo.findAll({
      where: { fecha_devolucion_real: null },
      include: [
        { model: Libro },
        { model: Usuario },
      ],
    });
  }
}