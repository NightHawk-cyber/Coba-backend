import { DataTypes } from 'sequelize';
import { db } from '../DB_config.js';

const schema = {
  filename : {
    type : DataTypes.STRING,
  },
  mimetype : {
    type : DataTypes.BLOB('long'),
  }
};

export const mediaModel = db.define('media', schema);