import dotenv from 'dotenv';
dotenv.config();
import app from './app.js';
import './Config/db.js'
const PORT=process.env.PORT||3001;
app.listen(PORT,()=>{console.log(`Server connected to port : ${PORT}`)});