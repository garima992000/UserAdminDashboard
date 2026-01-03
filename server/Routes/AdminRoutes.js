import express from 'express';
import { getAllUsers, login, signup,updateStatus } from '../Controllers/AdminControllers.js';
import Auth from '../Middlewares/Auth.js';
const routes=express.Router();

routes.post('/login',login)
routes.post('/signup',signup);
routes.patch('/updateUser/:id',updateStatus);
routes.get('/allusers',Auth,getAllUsers)
export default routes;