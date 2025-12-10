import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet'
import { db } from './DB_config.js';
import { route } from './routing/userRoute.js';

dotenv.config();
const app = express();
const port = process.env.SVR_PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended : true}));
app.use('/upload/', express.static('upload/'));
app.use(cors());
app.use(helmet());

db.sync({ force : true})
.then(() => console.info('database connected'))
.catch((e) => console.log(e.message));

app.use(route);

app.get("/old", (req, res) => res.redirect(301, "/new"));
app.get("/new", (req, res) => res.send("Hello redirect"));

app.listen(port , () => console.log(`listening in port ${port}`));