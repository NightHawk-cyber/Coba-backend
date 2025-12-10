import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();

const Host = process.env.HOST;
const port = process.env.PORT;
const User = process.env.USER;
const password = process.env.PASS;
const database = process.env.DB;
const Dialect = process.env.DIALECT;

export const db = new Sequelize(database, User, password, {
  host : Host,
  dialect : 'mysql',
});