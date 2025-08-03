// server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const UserModel = require('./models/Users');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/crud', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// Get all users
app.get('/', (req, res) => {
  UserModel.find({})
    .then(users => res.json(users))
    .catch(err => res.status(500).json({ error: err }));
});

app.get('/getUser/:id',(req,res)=>{
    const id=req.params.id;
    UserModel.findbyId({_id:id})
    .then(users=>res.json(users))
    .catch(err=>res.json(err))
})

app.put('/updateUser/:id',(req,res)=>{
    const id=req.params.id;
    UserModel.findByIdAndUpdate({_id:id},{name:req.body.name , email:req.body.email, age:req.body.age})
    .then(users=>res.json(users))
    .catch(err=>res.json(err))
})

// Create user
app.post("/createUser", (req, res) => {
  UserModel.create(req.body)
    .then(user => res.json(user))
    .catch(err => res.status(500).json({ error: err }));
});

app.delete('/deleteUser/:id',(req,res)=>{
    const id=req.params.id;
    UserModel.findByIdAndDelete(id)
    .then(result => res.json(result))
    .catch(err => res.json(err))
})




app.listen(3001, () => {
  console.log('🚀 Server is running on http://localhost:3001');
});
