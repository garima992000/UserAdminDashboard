import express from 'express';
import {   deleteUser, getLoggedInUser, loginUser, signupUser, updateUser} from '../Controllers/UserControllers.js';

import Auth from '../Middlewares/Auth.js';
import { getAllUsers, updateStatus } from '../Controllers/AdminControllers.js';
const routes=express.Router();

routes.post('/signupUser',signupUser);
routes.post('/loginUser',loginUser);
routes.get('/getUsers',Auth,getAllUsers);
routes.get('/getLoggedInUser',Auth,getLoggedInUser)
routes.patch('/updateUser/:id',updateStatus);
routes.patch('/editUser/:id',updateUser);
routes.delete('/deleteUser/:id',Auth,deleteUser)
export default routes;