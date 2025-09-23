import React from "react";
import {
  Box,
  Typography,
  TextField,
  InputAdornment,
  Grid,
} from "@mui/material";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import IconButton from "@mui/material/IconButton";
import SearchIcon from "@mui/icons-material/Search";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import ModeEditOutlinedIcon from "@mui/icons-material/ModeEditOutlined";
import WebhookIcon from "@mui/icons-material/Webhook";
import CollectionsIcon from "@mui/icons-material/Collections";
import ViewQuiltIcon from "@mui/icons-material/ViewQuilt";
import AdbIcon from "@mui/icons-material/Adb";
import SideBar from "./SideBar";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import Profile from "../assets/profile.jpg";
import SideBarTest from "./SideBarTest";

// const rows = [
//   { id: 1, name: "John Doe", lessons: "20 hours lessons", rate: "$100/hr" },
//   { id: 2, name: "John Doe", lessons: "20 hours lessons", rate: "$100/hr" },
//   { id: 3, name: "John Doe", lessons: "20 hours lessons", rate: "$100/hr" },
//   { id: 4, name: "John Doe", lessons: "20 hours lessons", rate: "$100/hr" },
// ];

// const columns: GridColDef[] = [
//   {
//     field: "name",
//     headerName: "Name",
//     flex: 1,
//     renderCell: (params) => (
//       <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
//         <Box
//           sx={{
//             backgroundImage: `url(${Profile})`,
//             backgroundRepeat: "no-repeat",
//             backgroundPosition: "center",
//             backgroundSize: "cover",
//             height: "30px",
//             width: "30px",
//             borderRadius: "50%",
//           }}
//         />
//         <Typography
//           sx={{ fontWeight: "bold", fontSize: "20px", color: " #3e5d75" }}
//         >
//           {params.value}
//         </Typography>
//       </Box>
//     ),
//   },
//   {
//     field: "lessons",
//     headerName: "Lessons",
//     flex: 1,
//     renderCell: (params) => (
//       <Typography sx={{ color: "grey" }}>{params.value}</Typography>
//     ),
//   },
//   {
//     field: "rate",
//     headerName: "Rate",
//     flex: 1,
//     renderCell: (params) => (
//       <Typography sx={{ color: "grey" }}>{params.value}</Typography>
//     ),
//   },
//   {
//     field: "actions",
//     headerName: "",
//     flex: 0.5,
//     sortable: false,
//     renderCell: () => <MoreHorizIcon />,
//   },
// ];

const Dashboard :React.FC = () => {
  const [age, setAge] = React.useState("");

  const handleChange = (event: SelectChangeEvent) => {
    setAge(event.target.value);
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: {
          xs: "column",
          md: "row",
        },
        // border:'1px solid black',
        width:'100%'
      }}
    >
      <SideBarTest />
      <Box
        sx={{
          height: "92Ivh",
          width: "100vw",
          borderRadius: "10px",
          bgcolor: "#ffffff",
          boxShadow: "10",
          display: "flex",
        
          // border:'1px solid black',
          overflow:"scroll",
          flexDirection: {
            xs: "column",
            sm: "column",
            md: "row",
          },
          padding: "10px",
        }}
      >
        <Box sx={{ flex: "3" }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              paddingRight: "10px",
              // border: "1px solid black",
            }}
          >
            <Typography
              sx={{ fontWeight: "bold", fontSize: "20px", color: " #3e5d75" }}
            >
              Dashboard
            </Typography>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                width: "230px",
                // border:'1px solid black'
              }}
            >
              <TextField
                variant="outlined"
                placeholder="Search "
                fullWidth
                size="small"
                sx={{
                  "& .MuiOutlinedInput-notchedOutline": {
                    border: "none",
                  },

                  // "&:hover .MuiOutlinedInput-notchedOutline": {
                  //   border: "none", // Ensure no border on hover
                  // },
                  // "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  //   border: "none", // No border when focused
                  // },
                  "&:hover .MuiSvgIcon-root": {
                    transform: "scale(1.2)",
                    transition: "transform 0.3s ease-in-out",
                  },
                  borderRadius: "10px",
                  "& .MuiOutlinedInput-root": {
                    width: {
                      xs: "100px",
                      sm: "180px",
                    },
                    height: "30px",
                    borderRadius: "10px",
                    backgroundColor: "#dde6ed",
                  },
                }}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                }}
              />
              <Box
                sx={{
                  height: "20px",
                  borderRadius: "10px",
                  bgcolor: "#dde6ed",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  "&:hover .MuiSvgIcon-root": {
                    transform: "scale(1.2)",
                    transition: "transform 0.3s ease-in-out",
                  },
                }}
              >
                <ContentCopyIcon sx={{ width: "20px" }} />
              </Box>
            </Box>
          </Box>
          <Grid
            container
            sx={{
              // border: "1px solid black",
              marginTop: "10px",
            }}
          >
            <Grid
              item
              xs={3.83}
              sx={{
                // border: "1px solid black",
                bgcolor: "#dde6ed",
                borderRadius: "10px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "space-around",
                height: "150px",
                margin: "5px",
                transition: "transform 0.5s ease, box-shadow 0.5s ease",
                "&:hover": {
                  transform: "scale(1.01)",
                  boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.1)",
                },
              }}
            >
              <Box
                sx={{
                  // border: "1px solid black",
                  width: "60px",
                  height: "60px",
                  borderRadius: "10px",
                  bgcolor: "white",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  "&:hover .MuiSvgIcon-root": {
                    transform: "scale(1.2)",
                    transition: "transform 0.3s ease-in-out",
                  },
                }}
              >
                <WebhookIcon sx={{ color: "#3e5d75" }} />
              </Box>
              <Box
                sx={{
                  // border: "1px solid black",
                  borderRadius: "10px",
                  bgcolor: "white",
                  width: "80%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Typography
                  sx={{
                    color: "#3e5d75",
                    fontWeight: "bold",
                    fontSize: { xs: "70%", sm: "100%" },
                  }}
                >
                  Web Development
                </Typography>
              </Box>
            </Grid>
            <Grid
              item
              xs={3.83}
              sx={{
                // border: "1px solid black",
                bgcolor: "#dde6ed",
                borderRadius: "10px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "space-around",
                height: "150px",
                margin: "5px",
                transition: "transform 0.5s ease, box-shadow 0.5s ease",
                "&:hover": {
                  transform: "scale(1.01)",
                  boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.1)",
                },
              }}
            >
              <Box
                sx={{
                  // border: "1px solid black",
                  width: "60px",
                  height: "60px",
                  borderRadius: "10px",
                  bgcolor: "white",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  "&:hover .MuiSvgIcon-root": {
                    transform: "scale(1.2)",
                    transition: "transform 0.3s ease-in-out",
                  },
                }}
              >
                <AdbIcon sx={{ color: "#3e5d75" }} />
              </Box>
              <Box
                sx={{
                  // border: "1px solid black",
                  borderRadius: "10px",
                  bgcolor: "white",
                  width: "80%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Typography
                  sx={{
                    color: "#3e5d75",
                    fontWeight: "bold",
                    fontSize: { xs: "70%", sm: "100%" },
                  }}
                >
                  App Development
                </Typography>
              </Box>
            </Grid>
            <Grid
              item
              xs={3.83}
              sx={{
                // border: "1px solid black",
                bgcolor: "#dde6ed",
                borderRadius: "10px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "space-around",
                height: "150px",
                margin: "5px",
                transition: "transform 0.5s ease, box-shadow 0.5s ease",
                "&:hover": {
                  transform: "scale(1.01)",
                  boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.1)",
                },
              }}
            >
              <Box
                sx={{
                  // border: "1px solid black",
                  width: "60px",
                  height: "60px",
                  borderRadius: "10px",
                  bgcolor: "white",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  "&:hover .MuiSvgIcon-root": {
                    transform: "scale(1.2)",
                    transition: "transform 0.3s ease-in-out",
                  },
                }}
              >
                <ViewQuiltIcon sx={{ color: "#3e5d75" }} />
              </Box>
              <Box
                sx={{
                  // border: "1px solid black",
                  borderRadius: "10px",
                  bgcolor: "white",
                  width: "80%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Typography
                  sx={{
                    color: "#3e5d75",
                    fontWeight: "bold",
                    fontSize: { xs: "70%", sm: "100%" },
                  }}
                >
                  UI & UX
                </Typography>
              </Box>
            </Grid>
          </Grid>
          <Box
            sx={{
              padding: "10px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              // border: "1px solid black",
            }}
          >
            <Typography sx={{ fontSize: "20px", color: "#3e5d75" }}>
              Teachers
            </Typography>
            <FormControl
              sx={{
                height: "30px",
                "& .MuiOutlinedInput-root": {
                  width: "130px",
                  height: "30px",
                  borderRadius: "10px",
                  alignItems: "center",
                  justifyContent: "center",
                  "& fieldset": {
                    borderColor: "grey", // Default border color
                  },
                  "&:hover fieldset": {
                    borderColor: "black", // Border color on hover
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "black", // Border color on focus
                  },
                },
                "& .MuiInputLabel-root": {
                  top: "50%", // Vertically align the label
                  transform: "translateY(-50%)",
                },
                "& .MuiInputLabel-shrink": {
                  display: "none", // Prevent shrinking of the label
                },
              }}
              size="small"
            >
              <InputLabel
                id="demo-select-small-label"
                sx={{ paddingLeft: "20px  " }}
              >
                English
              </InputLabel>
              <Select
                labelId="demo-select-small-label"
                id="demo-select-small"
                value={age}
                label="Age"
                onChange={handleChange}
                notched={false} // Prevent the notch in the border
              >
                <MenuItem value={10}>English</MenuItem>
                <MenuItem value={20}>Tamil</MenuItem>
                <MenuItem value={30}>Hindi</MenuItem>
              </Select>
            </FormControl>
          </Box>

          <Box sx={{padding:'10px'}}>
            <Grid container sx={{borderRadius:'10px',marginBottom:'10px',"&:hover": {
                  bgcolor:'#dde6ed'
                },}}>
              <Grid item xs={3} sx={{display:'flex',alignItems:'center',justifyContent:'space-around'}}>
              <Box
                sx={{
                  backgroundImage:`url(${Profile})` ,
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "center",
                  backgroundSize: "cover",
                  height: "30px",
                  width: "30px",
                  borderRadius: "50%",
                  
                  // objectFit: "cover",
                }}
              ></Box>
              <Typography
                sx={{ fontWeight: "bold", fontSize: "20px", color: " #3e5d75" }}
              >
                John Doe
              </Typography>
              </Grid>
              <Grid item xs={3} sx={{color:"grey",display:'flex',alignItems:'center',justifyContent:'space-around'}}>
                  20 hours lessons
              </Grid>
              <Grid item xs={3} sx={{color:"grey",display:'flex',alignItems:'center',justifyContent:'space-around'}}>
                  $100/hr.
              </Grid>
              <Grid item xs={3} sx={{display:'flex',alignItems:'center',justifyContent:'space-around'}}>
              <MoreHorizIcon />
              </Grid>
            </Grid>
            <Grid container sx={{borderRadius:'10px',marginBottom:'10px',"&:hover": {
                  bgcolor:'#dde6ed'
                },}}>
              <Grid item xs={3} sx={{display:'flex',alignItems:'center',justifyContent:'space-around'}}>
              <Box
                sx={{
                  backgroundImage: `url(${Profile})`,
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "center",
                  backgroundSize: "cover",
                  height: "30px",
                  width: "30px",
                  borderRadius: "50%",
                  
                  // objectFit: "cover",
                }}
              ></Box>
              <Typography
                sx={{ fontWeight: "bold", fontSize: "20px", color: " #3e5d75" }}
              >
                John Doe
              </Typography>
              </Grid>
              <Grid item xs={3} sx={{color:"grey",display:'flex',alignItems:'center',justifyContent:'space-around'}}>
                  20 hours lessons
              </Grid>
              <Grid item xs={3} sx={{color:"grey",display:'flex',alignItems:'center',justifyContent:'space-around'}}>
                  $100/hr.
              </Grid>
              <Grid item xs={3} sx={{display:'flex',alignItems:'center',justifyContent:'space-around'}}>
              <MoreHorizIcon />
              </Grid>
            </Grid>
            <Grid container sx={{borderRadius:'10px',marginBottom:'10px',"&:hover": {
                  bgcolor:'#dde6ed'
                },}}>
              <Grid item xs={3} sx={{display:'flex',alignItems:'center',justifyContent:'space-around'}}>
              <Box
                sx={{
                  backgroundImage: `url(${Profile})`,
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "center",
                  backgroundSize: "cover",
                  height: "30px",
                  width: "30px",
                  borderRadius: "50%",
                  
                  // objectFit: "cover",
                }}
              ></Box>
              <Typography
                sx={{ fontWeight: "bold", fontSize: "20px", color: " #3e5d75" }}
              >
                John Doe
              </Typography>
              </Grid>
              <Grid item xs={3} sx={{color:"grey",display:'flex',alignItems:'center',justifyContent:'space-around'}}>
                  20 hours lessons
              </Grid>
              <Grid item xs={3} sx={{color:"grey",display:'flex',alignItems:'center',justifyContent:'space-around'}}>
                  $100/hr.
              </Grid>
              <Grid item xs={3} sx={{display:'flex',alignItems:'center',justifyContent:'space-around'}}>
              <MoreHorizIcon />
              </Grid>
            </Grid>
            <Grid container sx={{borderRadius:'10px',marginBottom:'10px',"&:hover": {
                  bgcolor:'#dde6ed'
                },}}>
              <Grid item xs={3} sx={{display:'flex',alignItems:'center',justifyContent:'space-around'}}>
              <Box
                sx={{
                  backgroundImage: `url(${Profile})`,
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "center",
                  backgroundSize: "cover",
                  height: "30px",
                  width: "30px",
                  borderRadius: "50%",
                  
                  // objectFit: "cover",
                }}
              ></Box>
              <Typography
                sx={{ fontWeight: "bold", fontSize: "20px", color: " #3e5d75" }}
              >
                John Doe
              </Typography>
              </Grid>
              <Grid item xs={3} sx={{color:"grey",display:'flex',alignItems:'center',justifyContent:'space-around'}}>
                  20 hours lessons
              </Grid>
              <Grid item xs={3} sx={{color:"grey",display:'flex',alignItems:'center',justifyContent:'space-around'}}>
                  $100/hr.
              </Grid>
              <Grid item xs={3} sx={{display:'flex',alignItems:'center',justifyContent:'space-around'}}>
              <MoreHorizIcon />
              </Grid>
            </Grid>
          </Box>
          

          {/* <Box sx={{ height: 400, padding: "10px" }}>
            <DataGrid
              rows={rows}
              columns={columns}
              disableColumnMenu
              hideFooter
              sx={{
                "& .MuiDataGrid-columnHeaders": { display: "none" },
                "& .MuiDataGrid-cell": {
                  borderBottom: "none",
                },
                "& .MuiDataGrid-virtualScroller": {
                  bgcolor: "#f5f5f5",
                },
                "& .MuiDataGrid-row:hover": {
                  bgcolor: "#dde6ed",
                },
              }}
            />
          </Box> */}
        </Box>
        <Box sx={{ flex: "1" }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Typography
              sx={{ fontWeight: "bold", fontSize: "20px", color: " #3e5d75" }}
            >
              Profile
            </Typography>
            <Box
              sx={{
                height: "20px",
                borderRadius: "10px",
                bgcolor: "#dde6ed",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                "&:hover .MuiSvgIcon-root": {
                  transform: "scale(1.2)",
                  transition: "transform 0.3s ease-in-out",
                },
              }}
            >
              <ModeEditOutlinedIcon sx={{ width: "20px" }} />
            </Box>
          </Box>
          <Box
            sx={{
              // border: "1px solid black",
              padding: "10px",
              bgcolor: "#dde6ed",
              borderRadius: "10px",
              margin: "5px",
              marginTop: "20px",
              height: "85%",
            }}
          >
            <Box
              sx={{
                // border: "1px solid black",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexDirection: "column",
              }}
            >
              <Box
                sx={{
                  backgroundImage: `url(${Profile})`,
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "center",
                  backgroundSize: "cover",
                  height: "100px",
                  width: "100px",
                  borderRadius: "50%",
                  // objectFit: "cover",
                }}
              ></Box>
              <Typography
                sx={{ fontWeight: "bold", fontSize: "20px", color: " #3e5d75" }}
              >
                John Doe
              </Typography>
              <Typography sx={{ color: "grey" }}>Teacher</Typography>
            </Box>
            <Grid
              container
              sx={{
                // border: "1px solid black",
                bgcolor: "white",
                padding: "10px",
                borderRadius: "10px",
              }}
            >
              <Grid
                item
                xs={12}
                sx={{
                  // border: "1px solid black",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  bgcolor: "#dde6ed",
                  borderRadius: "10px",
                  marginBottom: "10px",
                }}
              >
                <Box
                  sx={{
                    bgcolor: "white",
                    borderRadius: "50%",
                    color: " #3e5d75",
                  }}
                >
                  <CollectionsIcon />
                </Box>
                <Box>
                  <Typography
                    sx={{
                      height: "10px",
                      fontSize: "15px",
                      fontWeight: "bold",
                    }}
                  >
                    HTML CSS
                  </Typography>
                  <Typography sx={{ fontSize: "12px" }}>2 hours</Typography>
                </Box>
                <Box>
                  <MoreHorizIcon />
                </Box>
              </Grid>
              <Grid
                item
                xs={12}
                sx={{
                  // border: "1px solid black",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  bgcolor: "#dde6ed",
                  borderRadius: "10px",
                  marginBottom: "10px",
                }}
              >
                <Box
                  sx={{
                    bgcolor: "white",
                    borderRadius: "50%",
                    color: " #3e5d75",
                  }}
                >
                  <CollectionsIcon />
                </Box>
                <Box>
                  <Typography
                    sx={{
                      height: "10px",
                      fontSize: "15px",
                      fontWeight: "bold",
                    }}
                  >
                    JavaScript
                  </Typography>
                  <Typography sx={{ fontSize: "12px" }}>2 hours</Typography>
                </Box>
                <Box>
                  <MoreHorizIcon />
                </Box>
              </Grid>
              <Grid
                item
                xs={12}
                sx={{
                  // border: "1px solid black",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  bgcolor: "#dde6ed",
                  borderRadius: "10px",
                  marginBottom: "10px",
                }}
              >
                <Box
                  sx={{
                    bgcolor: "white",
                    borderRadius: "50%",
                    color: " #3e5d75",
                  }}
                >
                  <CollectionsIcon />
                </Box>
                <Box>
                  <Typography
                    sx={{
                      height: "10px",
                      fontSize: "15px",
                      fontWeight: "bold",
                    }}
                  >
                    ReactNative
                  </Typography>
                  <Typography sx={{ fontSize: "12px" }}>2 hours</Typography>
                </Box>
                <Box>
                  <MoreHorizIcon />
                </Box>
              </Grid>
              <Grid
                item
                xs={12}
                sx={{
                  // border: "1px solid black",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  bgcolor: "#dde6ed",
                  borderRadius: "10px",
                  marginBottom: "10px",
                }}
              >
                <Box
                  sx={{
                    bgcolor: "white",
                    borderRadius: "50%",
                    color: " #3e5d75",
                  }}
                >
                  <CollectionsIcon />
                </Box>
                <Box>
                  <Typography
                    sx={{
                      height: "10px",
                      fontSize: "15px",
                      fontWeight: "bold",
                    }}
                  >
                    Express.Js
                  </Typography>
                  <Typography sx={{ fontSize: "12px" }}>2 hours</Typography>
                </Box>
                <Box>
                  <MoreHorizIcon />
                </Box>
              </Grid>
            </Grid>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Dashboard;
