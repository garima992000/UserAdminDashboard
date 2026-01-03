import mongoose from 'mongoose';

mongoose.connect('mongodb+srv://admin:admin123@cluster0.h9fzijr.mongodb.net/adminuser?appName=Cluster0/')
.then(()=>{console.log('MONGODB Connected!!')})
.catch((err)=>{console.log(err)});