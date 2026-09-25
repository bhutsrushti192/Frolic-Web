

import { useState, useEffect } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";

import {
  Box,
  Drawer,
  AppBar,
  Toolbar,
  List,
  Typography,
  Divider,
  IconButton,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  TextField,
  Button,
  Avatar,
  Menu,
  MenuItem,
  Card
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import DashboardIcon from "@mui/icons-material/Dashboard";
import SchoolIcon from "@mui/icons-material/School";
import AppRegistrationIcon from "@mui/icons-material/AppRegistration";
import SearchIcon from "@mui/icons-material/Search";
import SportsIcon from '@mui/icons-material/Sports';
import GridViewIcon from "@mui/icons-material/GridView";
import { useAuth } from "../context/AuthProvider";
import BubbleChartIcon from '@mui/icons-material/BubbleChart';
import MilitaryTechIcon from '@mui/icons-material/MilitaryTech';
import Diversity1Icon from '@mui/icons-material/Diversity1';
import PeopleIcon from '@mui/icons-material/People';
const drawerWidth = 240;
const collapsedWidth = 70;

const Layout = () => {
    const {user} = useAuth()
  const navigate = useNavigate();
  const location = useLocation();

  const [open, setOpen] = useState(true);
  const [anchorEl, setAnchorEl] = useState(null);

  const toggleDrawer = () => setOpen(!open);

  const handleProfileClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => setAnchorEl(null);

  const handleLogout = () => {
    setAnchorEl(null);
    navigate("/login");
  };

  

  const menuItems = [
    // { text: "Dashboard", icon: <GridViewIcon />, path: "/" },
        { text: "Institutes", icon: <SchoolIcon />, path: "/institute" },
        { text: "Users", icon: <SearchIcon />, path: "/users" },
        { text: "Department", icon: <BubbleChartIcon />, path: "/department" },
        { text: "Events", icon: <SportsIcon />, path: "/event" },
        { text: "Winner", icon: <MilitaryTechIcon />, path: "/winner" },
        { text: "Groups", icon: <Diversity1Icon />, path: "/groups" },
        { text: "Participants", icon: <PeopleIcon />, path: "/participants" },
    ];

  /* ---------------- SLIDER ---------------- */

  const slides = [
    { id: 1, image: "https://frolic.aswdc.in/images/old_frolic/slider6.jpg" },
    { id: 2, image: "https://frolic.aswdc.in/images/old_frolic/slider2.jpg" },
    { id: 3, image: "https://frolic.aswdc.in/images/old_frolic/slider3.jpg" },
    { id: 4, image: "https://frolic.aswdc.in/images/old_frolic/slider5.jpg" },
    { id: 5, image: "https://frolic.aswdc.in/images/old_frolic/slider4.jpg" }
  ];

  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const openMap = () => {
    window.open(
      "https://www.google.com/maps?q=Darshan+University+Rajkot+Gujarat+India",
      "_blank"
    );
  };

  return (
    <Box sx={{ display: "flex", background: "#121212", minHeight: "100vh" }}>

      {/* ---------------- NAVBAR ---------------- */}

      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          background: "#1e1e1e",
          width: `calc(100% - ${open ? drawerWidth : collapsedWidth}px)`,
          ml: `${open ? drawerWidth : collapsedWidth}px`,
          transition: "all .3s ease"
        }}
      >
        <Toolbar>

          <IconButton color="inherit" onClick={toggleDrawer}>
            <MenuIcon />
          </IconButton>

          {/* Search */}
          <Box sx={{ flexGrow: 1, mx: 3 }}>
            <TextField
              size="small"
              fullWidth
              placeholder="Search..."
              sx={{
                background: "#2c2c2c",
                borderRadius: 2,
                input: { color: "white" }
              }}
              InputProps={{
                startAdornment: <SearchIcon sx={{ mr: 1, color: "#aaa" }} />
              }}
            />
          </Box>

          {/* Profile */}
          {/* <Box
            onClick={handleProfileClick}
            sx={{
              display: "flex",
              alignItems: "center",
              mr: 2,
              cursor: "pointer"
            }}
          >
            <Avatar src={user.avatar} sx={{ mr: 1 }} />

            <Typography sx={{ fontSize: 14, fontWeight: 500 }}>
              {user.name}
            </Typography>
          </Box> */}
          <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1 }}>
                        
                      <div>Hellow! {user?.UserName}</div>   
                          
                          
                       
                    </Typography>

          {/* Login */}
          <Button
            variant="contained"
            sx={{
              background: "#1976d2",
              textTransform: "none",
              borderRadius: 2
            }}
            onClick={() => navigate("/login")}
          >
            Logout
          </Button>

          {/* Dropdown */}
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleClose}
          >
            <MenuItem onClick={handleLogout}>Logout</MenuItem>
          </Menu>

        </Toolbar>
      </AppBar>

      {/* ---------------- SIDEBAR ---------------- */}

      <Drawer
        variant="permanent"
        sx={{
          width: open ? drawerWidth : collapsedWidth,
          "& .MuiDrawer-paper": {
            width: open ? drawerWidth : collapsedWidth,
            background: "#1e1e1e",
            color: "white",
            transition: "all .3s ease"
          }
        }}
      >
        <Toolbar sx={{ cursor: "pointer" }} onClick={() => navigate("/")}>
          <img
            src="https://frolic.aswdc.in/images/logo/frolic_logo.png"
            height={40}
          />

          {open && (
            <Typography sx={{ ml: 1 }}>
              Frolic
            </Typography>
          )}
        </Toolbar>

        <Divider sx={{ borderColor: "#333" }} />

        <List>

          {menuItems.map((item) => (

            <ListItem key={item.text} disablePadding>

              <ListItemButton
                selected={location.pathname === item.path}
                onClick={() => navigate(item.path)}
                sx={{
                  borderRadius: 2,
                  mx: 1,
                  my: 0.5,
                  "&:hover": { background: "#2c2c2c" },
                  "&.Mui-selected": { background: "#1976d2" }
                }}
              >

                <ListItemIcon sx={{ color: "white" }}>
                  {item.icon}
                </ListItemIcon>

                {open && <ListItemText primary={item.text} />}

              </ListItemButton>

            </ListItem>

          ))}

        </List>

      </Drawer>

      {/* ---------------- MAIN CONTENT ---------------- */}

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          color: "white",
          width: `calc(100% - ${open ? drawerWidth : collapsedWidth}px)`
        }}
      >

        <Toolbar />

        {/* ---------------- DASHBOARD ---------------- */}

        {location.pathname === "/" && (
          <>

            {/* Slider */}
            <Box
              sx={{
                position: "relative",
                width: "100%",
                maxWidth: 1100,
                height: 500,
                margin: "auto",
                overflow: "hidden",
                borderRadius: 4,
                backgroundColor: "#000"
              }}
            >

              {slides.map((slide, index) => (
                <Box
                  key={slide.id}
                  sx={{
                    position: "absolute",
                    inset: 0,
                    opacity: index === current ? 1 : 0,
                    transition: "opacity 0.7s ease-in-out"
                  }}
                >
                  <Box
                    component="img"
                    src={slide.image}
                    sx={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover"
                    }}
                  />
                </Box>
              ))}

              <IconButton
                onClick={prevSlide}
                sx={{
                  position: "absolute",
                  top: "50%",
                  left: 15,
                  transform: "translateY(-50%)",
                  background: "rgba(0,0,0,.4)",
                  color: "#fff"
                }}
              >
                &#10094;
              </IconButton>

              <IconButton
                onClick={nextSlide}
                sx={{
                  position: "absolute",
                  top: "50%",
                  right: 15,
                  transform: "translateY(-50%)",
                  background: "rgba(0,0,0,.4)",
                  color: "#fff"
                }}
              >
                &#10095;
              </IconButton>

            </Box>

            {/* Cards */}
            <Box
              sx={{
                display: "flex",
                gap: 2,
                justifyContent: "center",
                mt: 5,
                flexWrap: "wrap"
              }}
            >

              {[
                ["📍", "Location", "Darshan University - Rajkot"],
                ["📅", "Date", "06/09/2025"],
                ["🎤", "Events", "31 Events"],
                ["👥", "Participants", "4000+ Students"]
              ].map((card, i) => (

                <Card
                  key={i}
                  sx={{
                    width: 200,
                    background: "#000",
                    borderRadius: 4,
                    p: 3,
                    textAlign: "center"
                  }}
                >

                  <Typography sx={{ fontSize: 36, color: "#ff00aa" }}>
                    {card[0]}
                  </Typography>

                  <Typography sx={{ color: "#fff", fontWeight: 600 }}>
                    {card[1]}
                  </Typography>

                  <Typography sx={{ color: "#ccc" }}>
                    {card[2]}
                  </Typography>

                </Card>

              ))}

            </Box>

            {/* Map */}
            <Box
              onClick={openMap}
              sx={{
                width: "85%",
                height: 300,
                cursor: "pointer",
                mt: 6,
                mx: "auto"
              }}
            >
              <iframe
                title="Darshan University"
                src="https://www.google.com/maps?q=Darshan+University+Rajkot+Gujarat+India&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, pointerEvents: "none" }}
              />
            </Box>

          </>
        )}

        {/* Other Pages */}
        <Outlet />

        {/* Footer */}
        <Box
          sx={{
            mt: 5,
            textAlign: "center",
            color: "#888",
            borderTop: "1px solid #333",
            pt: 2
          }}
        >
          <Typography variant="body2">
            © 2026 Frolic System | Admin Panel
          </Typography>
        </Box>

      </Box>

    </Box>
  );
};

export default Layout;









// import { useEffect, useState } from "react";
// import { Outlet, useNavigate, useLocation } from "react-router-dom";
// import {
//     Box,
//     Drawer,
//     AppBar,
//     Toolbar,
//     List,
//     Typography,
//     Divider,
//     IconButton,
//     ListItem,
//     ListItemButton,
//     ListItemIcon,
//     ListItemText,
// } from "@mui/material";
// import MenuIcon from "@mui/icons-material/Menu";
// import LogoutIcon from "@mui/icons-material/Logout";
// import GridViewIcon from "@mui/icons-material/GridView";
// import { useAuth } from "../context/AuthProvider";
// import { common } from "@mui/material/colors";
// import DashboardIcon from "@mui/icons-material/Dashboard";
// import SchoolIcon from "@mui/icons-material/School";
// import AppRegistrationIcon from "@mui/icons-material/AppRegistration";
// import SearchIcon from "@mui/icons-material/Search";
// import SportsIcon from '@mui/icons-material/Sports';
// import MilitaryTechIcon from '@mui/icons-material/MilitaryTech';
// import Diversity1Icon from '@mui/icons-material/Diversity1';
// import PeopleIcon from '@mui/icons-material/People';

// const drawerWidth = 240;

// const Layout = () => {
    
//     const navigate = useNavigate();
//     const {user} = useAuth()


//     const [mobileOpen, setMobileOpen] = useState(false);
//     const location = useLocation();

//     const handleDrawerToggle = () => {
//         setMobileOpen(!mobileOpen);
//     };

//     const handleLogout = () => {
//         navigate("/login");
//     };

//      const menuItems = [
//      { text: "Dashboard", icon: <GridViewIcon />, path: "/" },
//         { text: "Institutes", icon: <SchoolIcon />, path: "/institute" },
//         { text: "Users", icon: <SearchIcon />, path: "/users" },
//         { text: "Department", icon: <GridViewIcon />, path: "/department" },
//         { text: "Event", icon: <SportsIcon />, path: "/event" },
//         { text: "Winner", icon: <MilitaryTechIcon />, path: "/winner" },
//         { text: "Groups", icon: <Diversity1Icon />, path: "/groups" },
//         { text: "Participants", icon: <PeopleIcon />, path: "/participants" },
//     ];
    
//     const drawer = (
//         <Box>
//             <Toolbar>
//                 <Typography variant="h4" noWrap component="div">
//                    Frolic
//                 </Typography>
//             </Toolbar>
//             <Divider />
//             <List>
//                 {menuItems.map((item) => (
//                     <ListItem key={item.text} disablePadding>
//                         <ListItemButton
//                             selected={location.pathname === item.path}
//                             onClick={() => {
//                                 navigate(item.path);
//                                 setMobileOpen(false);
//                             }}
//                         >
//                             <ListItemIcon>{item.icon}</ListItemIcon>
//                             <ListItemText primary={item.text} />
//                         </ListItemButton>
//                     </ListItem>
//                 ))}
//             </List>
//             <Divider />
//             <List>
//                 <ListItem disablePadding>
//                     <ListItemButton onClick={handleLogout}>
//                         <ListItemIcon>
//                             <LogoutIcon />
//                         </ListItemIcon>
//                         <ListItemText primary="Logout" />
//                     </ListItemButton>
//                 </ListItem>
//             </List>
//         </Box>
//     );

//     return (
//         <Box sx={{ display: "flex" }}>
//             <AppBar
//                 position="fixed"
//                 color="secondary"
//                 sx={{
//                     width: { sm: `calc(100% - ${drawerWidth}px)` },
//                     ml: { sm: `${drawerWidth}px` },
//                 }}
//             >
//                 <Toolbar>
//                     <IconButton
//                         color="inherit"
//                         aria-label="open drawer"
//                         edge="start"
//                         onClick={handleDrawerToggle}
//                         sx={{ mr: 2, display: { sm: "none" } }}
//                     >
//                         <MenuIcon />
//                     </IconButton>
//                     <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1 }}>
                        
//                           {user?.UserName} 
                          
                          
                       
//                     </Typography>
//                 </Toolbar>
//             </AppBar>
//             <Box
//                 component="nav"
//                 sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
//             >
//                 <Drawer
//                     variant="temporary"
//                     open={mobileOpen}
//                     onClose={handleDrawerToggle}
//                     ModalProps={{
//                         keepMounted: true,
//                     }}
//                     sx={{
//                         display: { xs: "block", sm: "none" },
//                         "& .MuiDrawer-paper": {
//                             boxSizing: "border-box",
//                             width: drawerWidth,
//                         },
//                     }}
//                 >
//                     {drawer}
//                 </Drawer>
//                 <Drawer
//                     variant="permanent"
//                     sx={{
//                         display: { xs: "none", sm: "block" },
//                         "& .MuiDrawer-paper": {
//                             boxSizing: "border-box",
//                             width: drawerWidth,
//                         },
//                     }}
//                     open
//                 >
//                     {drawer}
//                 </Drawer>
//             </Box>
//             <Box
//                 component="main"
//                 sx={{
//                     flexGrow: 1,
//                     p: 3,
//                     width: { sm: `calc(100% - ${drawerWidth}px)` },
//                 }}
//             >
//                 <Toolbar />
//                 <Outlet />
//             </Box>
//         </Box>
//     );
// };

// export default Layout;