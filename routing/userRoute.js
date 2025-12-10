import express from 'express';
import { adding, viewAll, searching, update , deleting } from '../control/userControl.js';
import { upload, posting, lihat } from "../control/mediaControl.js";

export const route = express.Router();

route.post('/adding', adding);
route.get('/view', viewAll);
route.get('/search/:nama', searching);
route.post('/update/:nama', update);
route.delete('/hapus/:nama', deleting);
route.post('/upload', upload.single('mimetype'), posting);
route.get('/views', lihat);