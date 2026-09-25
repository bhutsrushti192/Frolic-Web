import { computeSlots } from "@mui/x-data-grid/internals";
import Api from "./Api";

export async function getAllDepartment(){
   const response = await Api.get('/departments')
//    console.log(response.data.institutes[0].InstituteName)
    console.log(response)
   return response.data;

}

export async function insertDepartment(data) {
    const response = await Api.post('/departments',data);
    return response.data;
}

export async function updateDepartment(id,data) {
    const response = await Api.patch(`/departments/${id}`,data);
    return response.data;
}


export const deleteDepartment = async (id) => {
  const res = await Api.delete(`/departments/${id}`);
  return res.data;
};

export const getDepByInst= async (id) => {
  const res = await Api.get(`/departments/${id}/departments`);
  return res.data;
};