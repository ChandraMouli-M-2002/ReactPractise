import React from "react";
import { Box, Button, Typography, IconButton,
  Menu,
  MenuItem, } from "@mui/material";
import { Menu as MenuIcon } from "@mui/icons-material";

import HomeIcon from "@mui/icons-material/Home";
import AssignmentTurnedInIcon from "@mui/icons-material/AssignmentTurnedIn";
import SummarizeIcon from "@mui/icons-material/Summarize";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import HelpOutlineOutlinedIcon from "@mui/icons-material/HelpOutlineOutlined";
import WalletIcon from '@mui/icons-material/Wallet';
import PhonelinkOutlinedIcon from "@mui/icons-material/PhonelinkOutlined";
import { useNavigate, useLocation } from "react-router-dom";
import { useMediaQuery, useTheme } from "@mui/material";
import LogoutIcon from '@mui/icons-material/Logout';


const SideBar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  // Function to handle navigation
  const handleNavigation = (path: string) => {
    navigate(path);
    setAnchorEl(null); // Close the menu on navigation
  };

  // Open and close menu for mobile
  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  // Define navigation items as an array to improve readability
  const navigationItems: Array<{
    label: string;
    icon: React.ReactNode;
    path: string;
  }> = [
    { label: "Dashboard", icon: <HomeIcon />, path: "/dashboard" },
    { label: "Training", icon: <AssignmentTurnedInIcon />, path: "/training" },
    { label: "Report", icon: <SummarizeIcon />, path: "/report" },
    { label: "Wallet", icon: <WalletIcon />, path: "/wallet" },
    { label: "Message", icon: <ChatBubbleOutlineIcon />, path: "/message" },
    { label: "Help", icon: <HelpOutlineOutlinedIcon />, path: "/help" },  
  ];


  const navigationItem: Array<{
    label: string;
    path: string;
  }> = [
    { label: "Dashboard", path: "/dashboard" },
    { label: "Training",  path: "/training" },
    { label: "Report",path: "/report" },
    { label: "Wallet",  path: "/wallet" },
    { label: "Message",  path: "/message" },
    { label: "Help",  path: "/help" },  
  ];

  return (<>
    {isMobile?(
      <Box sx={{display:'flex',alignItems:'center',justifyContent:'space-between',border:'1px solid black'}}>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          width: "150px",
          padding: "5px",
        
        }}
      >
        <PhonelinkOutlinedIcon />
        <Typography
          variant="h5"
          sx={{ paddingLeft: "20px", fontSize: "30px", fontWeight: "bold" }}
        >
          EduFlex
        </Typography>
      </Box>
              <IconButton
                edge="end"
                color="inherit"
                onClick={handleMenuOpen}
                sx={{ color: "black" }}
              >
                <MenuIcon />
              </IconButton>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
                sx={{borderRadius:'20px'}}
                anchorOrigin={{ vertical: "top", horizontal: "right" }}
                transformOrigin={{ vertical: "top", horizontal: "right" }}
              >
                {navigationItem.map(({ label,path }) => (
                <MenuItem onClick={() => handleNavigation(path)} sx={{ backgroundColor: location.pathname === path ? "#27374d" : "transparent",
                  color: location.pathname === path ? "white" : "#27374d",
                  "&:hover": { backgroundColor: "#27374d", color: "white" },}}>
                  {label}
                </MenuItem>
                ))}
              </Menu>
            </Box>
    ):(
      <Box sx={{ bgcolor: "#dde6ed", width: "200px" }}>
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          width: "150px",
          padding: "5px",
        }}
      >
        <PhonelinkOutlinedIcon />
        <Typography
          variant="h5"
          sx={{ paddingLeft: "20px", fontSize: "30px", fontWeight: "bold" }}
        >
          EduFlex
        </Typography>
      </Box>

      {/* Navigation Buttons */}
      <Box sx={{ padding: "10px" }}>
        {navigationItems.map(({ label, icon, path }) => (
          <Button
            key={path}
            onClick={() => navigate(path)}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-start",
              width: "170px",
              padding: "10px",
              borderRadius: "10px",
              height: "30px",
              marginBottom: "15px",
              cursor: "pointer",
              backgroundColor: location.pathname === path ? "#27374d" : "transparent",
              color: location.pathname === path ? "white" : "#27374d",
              "&:hover": { backgroundColor: "#27374d", color: "white" },
            }}
          >
            {icon}
            <Box sx={{ paddingLeft: "20px" }}>{label}</Box>
          </Button>
        ))}
      </Box>
      <Box sx={{
         display: "flex",
         alignItems: "center",
         justifyContent: "flex-start",
         width: "170px",
         padding: "10px",
         marginTop:'150px',
         height: "10px", 
      }}>
      <Button
            
            onClick={() => navigate('/')}
            sx={{
              borderRadius: "10px",
              height:'30px',
              width:'200px',
              fontSize:'5px',
              color:  "#27374d",
              "&:hover": { backgroundColor: "#27374d", color: "white" },
            }}
          >
        <LogoutIcon />
        <Typography
          variant="h6"
        
        >
          LogOut
        </Typography>
      </Button>
      </Box>
    </Box>
    )}
    </>
    
  );
};

export default SideBar;
