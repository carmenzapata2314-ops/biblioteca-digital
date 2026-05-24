import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';

export class Libro extends Model {
  declare id: number;
  declare titulo: string;
  declare isbn: string;
  declare anio_publicacion: number;
  declare copias_disponibles: number;
  declare activo: boolean;
}

Libro.init({
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  titulo: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  isbn: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  anio_publicacion: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  copias_disponibles: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 1,
    validate: { min: 0 },
  },
  activo: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
}, {
  sequelize,
  tableName: 'libros',
  timestamps: true,
});