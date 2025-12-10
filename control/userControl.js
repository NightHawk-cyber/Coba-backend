import { uModel } from '../model/userModel.js';

export const adding = async (req, res) => {
  const user = new uModel(req.body);
  
  const finding = await uModel.findOne({ where : { username : req.body.username}});
  
  if (!finding) {
  try {
    const data = await user.save();
    res.redirect(301,"/view").send("data upload success");
    } catch(e) {
    console.log(e);
  }
  } else {
    res.status(400).send('Username sudah ada');
  }
};

export const viewAll = async (req, res) => {
  const response = await uModel.findAll();
  
  !response &&  res.status(404).send('All of User Not Found');
  
  try {
    const data = response;
    res.status(202).send(data);
  } catch(e) {
    console.log(e);
  }
};

export const searching = async (req, res) => {
  const parameter = req.params.nama;
  
  try {
    const response = await uModel.findOne({ where : { username : parameter}});
    const data = response;
    res.status(200).json({data});
  } catch(e) {
    console.log(e);
  }
};


export async function update(req, res) {
  const parameter = req.params.nama;
  const newUser = req.body;
  
  const response = await uModel.findOne({ where : {username : parameter}});
  
  !response && res.status(404).send(`User @${parameter} is not found`);
  
  !newUser && res.status(400).send('User Cannot empty');
  
  try {
    const data = await uModel.update( newUser , response);
    res.status(200).send(data);
  } catch (e) {
    console.log(e);
  }
}

export async function deleting(req, res) {
  const parameter = req.params.nama;
  
  try {
    await uModel.destroy({ where : { username : parameter }} );
    res.status(200).send('Data has been deleted');
  } catch (e) {
    console.log(e);
  }
}