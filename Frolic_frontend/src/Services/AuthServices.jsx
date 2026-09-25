// import Api from "./Api"

// export const loginService=(data)=>{
//     const response = Api.post('/auth/login',data)
//     console.log("response=",response)
// }
// export const registerService=(data)=>{
//     const response = Api.post('/auth/registration',data)
//     console.log("response=",response)
// }
// export const InstituteService=(data)=>{
//     const response = Api.post('/institute',data)
//     console.log("response=",response)
// }
// export const Events=(data)=>{
//     const response = Api.post('/events',data)
//     console.log("response=",response)
// }


import Api from "./Api"

//  export const loginService= async (data)=>{
//      const response = await Api.post('/auth/login',data)
//       console.log("response=",response)
//       return response.data
//  }

// import axios from "axios";



export const loginService = async (data) => {
  const response = await Api.post( "/auth/login",data);

  console.log("response=", response);
  return response.data;
};



export const registerService=(data)=>{
     const response =Api.post('/auth/registration',data)
     console.log("response=",response)
}

// export const InstituteService=(data)=>{
//      const response =Api.post('/institute',data)
//      console.log("response=",response)
// }