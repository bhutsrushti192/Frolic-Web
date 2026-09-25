import { computeSlots } from "@mui/x-data-grid/internals";
import Api from "./Api";

export async function getAllEvent(){
   const response = await Api.get('/events')
//    console.log(response.data.institutes[0].InstituteName)
    console.log("it's my data="+response.data)
   return response.data;

}

export async function insertEvent(data) {
    const response = await Api.post('/events',data);
    return response.data;
}

export async function updateEvent(id,data) {
    const response = await Api.patch(`/events/${id}`,data);
    return response.data;
}


export const deleteEvent = async (id) => {
  const res = await Api.delete(`/events/${id}`);
  return res.data;
};

export const getEventByDept= async (id) => {
  const res = await Api.get(`/events/${id}/events`);
  return res.data;
};

export async function getSingleEvent(){
   const response = await Api.get(`/events/${id}`)
    console.log(response)
   return response.data;
}