import multer from 'multer';
import { mediaModel } from '../model/mediaModel.js';

export const storage = multer.diskStorage({
  destination : (req, file, cb) => {
    cb(null, "upload/");
  },
  filename : (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalName + (".jpg" || ".png"));
  }
});

export const upload = multer({ storage : storage });

export const posting = async (req, res) => {
  const { filename, mimetype } = req.file;
  
  const newFile = new mediaModel(req.file);
  try {
    const data = await newFile.save();
    res.status(200).send(data);
  } catch (e) {
    console.log(e);
    res.status(500).send(e);
  }
};

export const lihat = async (req, res) => {
  try {
    const data = await mediaModel.findAll();
    res.status(201).send(data.mimetype);
  } catch (e) {
    res.status(500).json({
      message : "Gagal"
    })
  }
};