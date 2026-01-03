import adminInstance from "../AdminInstance";

export const adminLogin=async(data)=>{
    try {
        let response=await adminInstance.post('/login',data);
        return response.data;
    } catch (error) {
        console.log(error);
    }
}

export const updateStatus=async(id,status)=>{
  try {
    let response=await adminInstance.patch(`/updateUser/${id}`,{active:status});
    return response.data;
  } catch (error) {
    console.log(error)
  }
}