import sequelize from '../config/db.js';
import User from './User.js';
import Patient from './Patient.js';

User.hasMany(Patient, { foreignKey: 'doctorId', as: 'patients', onDelete: 'CASCADE' });
Patient.belongsTo(User, { foreignKey: 'doctorId', as: 'doctor' });

export { sequelize, User, Patient };