import React from "react";
import { Box, Button, Typography } from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import AssignmentTurnedInIcon from "@mui/icons-material/AssignmentTurnedIn";
import SummarizeIcon from "@mui/icons-material/Summarize";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import HelpOutlineOutlinedIcon from "@mui/icons-material/HelpOutlineOutlined";
import ShowChartOutlinedIcon from "@mui/icons-material/ShowChartOutlined";
import PhonelinkOutlinedIcon from "@mui/icons-material/PhonelinkOutlined";
import { useNavigate, useLocation } from "react-router-dom";

const SideBar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Define navigation items as an array to improve readability
  const navigationItems: Array<{
    label: string;
    icon: React.ReactNode;
    path: string;
  }> = [
    { label: "Dashboard", icon: <HomeIcon />, path: "/" },
    { label: "Assignment", icon: <AssignmentTurnedInIcon />, path: "/assignment" },
    { label: "Report", icon: <SummarizeIcon />, path: "/report" },
    { label: "Wallet", icon: <ShowChartOutlinedIcon />, path: "/wallet" },
    { label: "Message", icon: <ChatBubbleOutlineIcon />, path: "/message" },
    { label: "Help", icon: <HelpOutlineOutlinedIcon />, path: "/help" },  
  ];

  return (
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
    </Box>
  );
};

export default SideBar;
