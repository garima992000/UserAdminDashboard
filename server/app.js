import express from 'express';
import cors from 'cors';
import AdminRoutes from './Routes/AdminRoutes.js';
import UserRoutes from './Routes/UserRoutes.js'
const app=express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use('/user',UserRoutes);
app.use('/admin',AdminRoutes)
app.get('/',(req,res)=>{
    res.send('HI GARIMA!!');
})

export default app;