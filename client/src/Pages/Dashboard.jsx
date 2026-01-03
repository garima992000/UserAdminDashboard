import React, { useEffect, useState } from 'react'
import { getLoggedInUser } from '../Services/User/UserServices';
const Dashboard = () => {
  const[loggedInUser,setLoggedInUser]=useState(null);
  const getUser=async()=>{
    const response=await getLoggedInUser();
    setLoggedInUser(response.user);
  }
  useEffect(()=>{
    getUser();
  },[])
  return (
    <div>
      <h1>HELLO {loggedInUser?.username}</h1>
    </div>
  )
}

export default Dashboard
