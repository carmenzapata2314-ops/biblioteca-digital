import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';

export class Prestamo extends Model {
  declare id: number;
  declare libro_id: number;
  declare usuario_id: number;
  declare fecha_prestamo: Date;
  declare fecha_devolucion_esp: Date;
  declare fecha_devolucion_real: Date | null;
}

Prestamo.init({
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  libro_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  usuario_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  fecha_prestamo: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW,
  },
  fecha_devolucion_esp: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  fecha_devolucion_real: {
    type: DataTypes.DATE,
    allowNull: true,
  },
}, {
  sequelize,
  tableName: 'prestamos',
  timestamps: true,
});