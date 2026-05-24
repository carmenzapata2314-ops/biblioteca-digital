import { Autor }    from './Autor';
import { Libro }    from './Libro';
import { Usuario }  from './Usuario';
import { Prestamo } from './Prestamo';

// Libro - Autor (N:M)
Libro.belongsToMany(Autor, { through: 'libro_autores', foreignKey: 'libro_id' });
Autor.belongsToMany(Libro, { through: 'libro_autores', foreignKey: 'autor_id' });

// Prestamo - Libro (N:1)
Prestamo.belongsTo(Libro,   { foreignKey: 'libro_id' });
Libro.hasMany(Prestamo,     { foreignKey: 'libro_id' });

// Prestamo - Usuario (N:1)
Prestamo.belongsTo(Usuario,  { foreignKey: 'usuario_id' });
Usuario.hasMany(Prestamo,    { foreignKey: 'usuario_id' });

export { Autor, Libro, Usuario, Prestamo };