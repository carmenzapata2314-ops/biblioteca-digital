import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';

export class Autor extends Model {
  declare id: number;
  declare nombre: string;
  declare apellido: string;
  declare nacionalidad: string;
}

Autor.init({
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  nombre: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  apellido: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  nacionalidad: {
    type: DataTypes.STRING,
    allowNull: false,
  },
}, {
  sequelize,
  tableName: 'autores',
  timestamps: true,
});