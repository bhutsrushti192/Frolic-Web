// import {
//     Alert,
//     Box,
//     Button,
//     Container,
//     Paper,
//     TextField,
//     Typography,
// } from "@mui/material";
// import { useState } from "react";
// //import Api from "../Services/Api";
// import { useNavigate } from "react-router-dom";
// import { loginService } from "../Services/AuthServices";

// function LoginPage() {
//     const [data, setData] = useState({ UserName: "", Password: "" });
//     const [error, setError] = useState(null);
//     const navigate = useNavigate();

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         loginService(data);
//         navigate("/")
//     };

//     return (
//         <Container maxWidth="sm">
//             <Box
//                 sx={{
//                     marginTop: 8,
//                     display: "flex",
//                     flexDirection: "column",
//                     alignItems: "center",
//                 }}
//             >
//                 <Paper elevation={3} sx={{ padding: 4, width: "100%" }}>
//                     <Typography component="h1" variant="h4" align="center" gutterBottom>
//                         Frolic
//                     </Typography>
//                     <Typography
//                         component="h2"
//                         variant="h6"
//                         align="center"
//                         color="textSecondary"
//                         gutterBottom
//                     >
//                         Sign In
//                     </Typography>
//                     {error && (
//                         <Alert severity="error" sx={{ mt: 2 }}>
//                             {error}
//                         </Alert>
//                     )}
//                     <Box component="form" onSubmit={handleSubmit} sx={{ mt: 3 }}>
//                         <TextField
//                             margin="normal"
//                             required
//                             fullWidth
//                             id="username"
//                             label="Username"
//                             name="username"
//                             autoComplete="username"
//                             autoFocus
//                             onChange={(e) => setData({ ...data, UserName: e.target.value })}
//                         />
//                         <TextField
//                             margin="normal"
//                             required
//                             fullWidth
//                             name="password"
//                             label="Password"
//                             type="password"
//                             id="password"
//                             autoComplete="current-password"
//                             onChange={(e) => setData({ ...data, Password: e.target.value })}
//                         />
//                         <Button
//                             type="submit"
//                             fullWidth
//                             variant="contained"
//                             sx={{ mt: 3, mb: 2 }}
//                         >
//                             Sign In
//                         </Button>
//                     </Box>
//                 </Paper>
//             </Box>
//         </Container>
//     );
// }

// export default LoginPage;


import {
Alert,
 Box,
 Button,
 Container,
 Paper,
 TextField,
 Typography,
} from "@mui/material";
import { useState } from "react";
//import { Navigate } from "react-router-dom";
import { loginService } from "../Services/AuthServices";
//import api from "../services/api";
import { useNavigate } from "react-router-dom";




// function getTokenFromCookies() {
//   const cookies = document.cookie.split("; ");
//   const tokenCookie = cookies.find(row => row.startsWith("token="));

//   if (tokenCookie) {
//     return tokenCookie.split("=")[1];
//   }

//   return null;
// }

// const token = getTokenFromCookies();
// console.log(token);

function LoginPage() {
 const [data, setData] = useState({ EmailAddress: "", UserPassword: "" });
 const [error, setError] = useState(null);
 const navigate = useNavigate();

//  const handleSubmit = async (e) => {
//      e.preventDefault();
//      loginService(data);
//      navigate("/")
//  };
const handleSubmit = async (e) => {

  e.preventDefault();

  try {

    const res = await loginService(data);
    console.log(res)
    navigate("/");
  

  } catch (err) {

    setError(err.response?.data?.message);
    
  }

};

 return (
<Container maxWidth="sm">
 <Box
  sx={{
   marginTop: 8,
   display: "flex",
   flexDirection: "column",
   alignItems: "center",
  }}
 >
  <Paper elevation={3} sx={{ padding: 4, width: "100%" }}>
   <Typography component="h1" variant="h4" align="center" gutterBottom>
     {/* DineFlow POS */}
     Frolic
   </Typography>
   <Typography
    component="h2"
    variant="h6"
    align="center"
    color="textSecondary"
    gutterBottom 
   >
   Sign In
   </Typography>
   {error && (
    <Alert severity="error" sx={{ mt: 2 }}>
     {error}
    </Alert>
   )}
   <Box component="form" onSubmit={handleSubmit} sx={{ mt: 3 }}>
    <TextField
     margin="normal"
     required
     fullWidth
     id="username"
     label="Username"
     name="username"
     autoComplete="username"
     autoFocus
     onChange={(e) => setData({ ...data, EmailAddress: e.target.value })}
    />
    <TextField
     margin="normal"
     required
     fullWidth
     name="password"
     label="Password"
     type="password"
     id="password"
     autoComplete="current-password"
     onChange={(e) => setData({ ...data, UserPassword: e.target.value })}
    />
    <Button
     type="submit"
     fullWidth
     variant="contained"
     sx={{ mt: 3, mb: 2 }}
    >
     Sign In
    </Button>
   </Box>
  </Paper>
 </Box>
</Container>
 );
}

export default LoginPage;

