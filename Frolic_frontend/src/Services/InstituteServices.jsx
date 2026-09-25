import { computeSlots } from "@mui/x-data-grid/internals";
import Api from "./Api";

export async function getAll(){
   const response = await Api.get('/institute')
//    console.log(response.data.institutes[0].InstituteName)
   return response.data;
}

export async function insertInstitute(data) {
    const response = await Api.post('/institute',data);
    return response.data;
}

export async function updateInstitute(id,data) {
    const response = await Api.patch(`/institute/${id}`,data);
    return response.data;
}


export const deleteInstitute = async (id) => {
  const res = await Api.delete(`/institute/${id}`);
  return res.data;
};