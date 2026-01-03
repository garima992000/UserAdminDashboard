import {createBrowserRouter, Outlet} from 'react-router-dom';
import Login from '../Pages/Login';
import Signup from '../Pages/Signup';
import Dashboard from '../Pages/Dashboard';
import UserLayout from '../Layout/UserLayout';
import AdminLogin from '../Pages/AdminLogin';
import AdminDashboard from '../Pages/AdminDashboard';

export const routes=createBrowserRouter([
  {
    path:'/user',
    element:<Outlet></Outlet>,
    children:[
          {
     path:'login',
     element:<Login/>
    },
    {
        path:'signup',
        element:<Signup/>
    },{
        path:'dashboard',
        element:<Dashboard/>
    }
    ]
  },
  {
    path:'/admin',
    element:<Outlet></Outlet>,
    children:[
          {
     path:'login',
     element:<AdminLogin/>
    },
    {
        path:'dashboard',
        element:<AdminDashboard/>
    }
    ]
  },
])

