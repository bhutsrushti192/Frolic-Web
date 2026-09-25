// // import React from 'react'

// // function Registerpage() {
// //   return (
// //     <div>
// //       <h1>hiii</h1>
// //     </div>
// //   )
// // }

// // export default Registerpage



// import {
//   Alert,
//   Box,
//   Button,
//   Container,
//   Paper,
//   TextField,
//   Typography,
//   FormControlLabel,
//   Checkbox,
// } from "@mui/material";
// import { useState } from "react";
// import { registerService } from "../Services/AuthServices";
// import { useNavigate } from "react-router-dom";

// function RegisterPage() {
//   const [data, setData] = useState({
//     UserName: "",
//     UserPassword: "",
//     EmailAddress: "",
//     PhoneNumber: "",
//     isAdmin: false,
//   });

//   const [error, setError] = useState(null);
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await registerService(data);
//       navigate("/");
//     } catch (err) {
//       setError("Registration failed. Please try again.");
//     }
//   };

//   return (
//     <Container maxWidth="sm">
//       <Box
//         sx={{
//           marginTop: 8,
//           display: "flex",
//           flexDirection: "column",
//           alignItems: "center",
//         }}
//       >
//         <Paper elevation={3} sx={{ padding: 4, width: "100%" }}>
//           <Typography component="h1" variant="h4" align="center" gutterBottom>
             
//           </Typography>

//           <Typography
//             component="h2"
//             variant="h6"
//             align="center"
//             color="textSecondary"
//             gutterBottom
//           >
//             Register
//           </Typography>

//           {error && (
//             <Alert severity="error" sx={{ mt: 2 }}>
//               {error}
//             </Alert>
//           )}

//           <Box component="form" onSubmit={handleSubmit} sx={{ mt: 3 }}>
//             <TextField
//               margin="normal"
//               required
//               fullWidth
//               label="Username"
//               onChange={(e) =>
//                 setData({ ...data, UserName: e.target.value })
//               }
//             />

//             <TextField
//               margin="normal"
//               required
//               fullWidth
//               label="Email Address"
//               type="email"
//               onChange={(e) =>
//                 setData({ ...data, EmailAddress: e.target.value })
//               }
//             />

//             <TextField
//               margin="normal"
//               required
//               fullWidth
//               label="Phone Number"
//               onChange={(e) =>
//                 setData({ ...data, PhoneNumber: e.target.value })
//               }
//             />

//             <TextField
//               margin="normal"
//               required
//               fullWidth
//               label="Password"
//               type="password"
//               onChange={(e) =>
//                 setData({ ...data, UserPassword: e.target.value })
//               }
//             />

//             <FormControlLabel
//               control={
//                 <Checkbox
//                   checked={data.isAdmin}
//                   onChange={(e) =>
//                     setData({ ...data, isAdmin: e.target.checked })
//                   }
//                 />
//               }
//               label="Register as Admin"
//             />

//             <Button
//               type="submit"
//               fullWidth
//               variant="contained"
//               sx={{ mt: 3, mb: 2 }}
//             >
//               Register
//             </Button>
//           </Box>
//         </Paper>
//       </Box>
//     </Container>
//   );
// }

// export default RegisterPage;



import {
  Alert,
  Box,
  Button,
  Container,
  Paper,
  TextField,
  Typography,
  FormControlLabel,
  Checkbox,
} from "@mui/material";
import { useState } from "react";
//import { registerService } from "../Services/AuthSrvices";
import { useNavigate } from "react-router-dom";
import { registerService } from "../Services/AuthServices";

function RegisterPage() {
  const [data, setData] = useState({
    UserName: "",
    UserPassword: "",
    EmailAddress: "",
    PhoneNumber: "",
    isAdmin: false,
  });

  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await registerService(data);
      navigate("/");
    } catch (err) {
      setError("Registration failed. Please try again.");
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
            DineFlow POS
          </Typography>

          <Typography
            component="h2"
            variant="h6"
            align="center"
            color="textSecondary"
            gutterBottom
          >
            Register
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
              label="Username"
              onChange={(e) =>
                setData({ ...data, UserName: e.target.value })
              }
            />

            <TextField
              margin="normal"
              required
              fullWidth
              label="Email Address"
              type="email"
              onChange={(e) =>
                setData({ ...data, EmailAddress: e.target.value })
              }
            />

            <TextField
              margin="normal"
              required
              fullWidth
              label="Phone Number"
              onChange={(e) =>
                setData({ ...data, PhoneNumber: e.target.value })
              }
            />

            <TextField
              margin="normal"
              required
              fullWidth
              label="Password"
              type="password"
              onChange={(e) =>
                setData({ ...data, UserPassword: e.target.value })
              }
            />

            <FormControlLabel
              control={
                <Checkbox
                  checked={data.isAdmin}
                  onChange={(e) =>
                    setData({ ...data, isAdmin: e.target.checked })
                  }
                />
              }
              label="Register as Admin"
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 3, mb: 2 }}
            >
              Register
            </Button>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
}

export default RegisterPage;