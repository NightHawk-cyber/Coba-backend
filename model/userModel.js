import { DataTypes } from 'sequelize';
import { db } from '../DB_config.js';

const schema = {
  username : {
    type : DataTypes.STRING,
    allowNull : false,
  },
  password : {
    type : DataTypes.STRING,
    allowNull : false,
  },
};

export const uModel = db.define('users', schema);