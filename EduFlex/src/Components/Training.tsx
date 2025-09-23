import React from "react";
import {
  Box,
  Button,
  Chip,
  FormControl,
  Grid,
  IconButton,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  SelectChangeEvent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import SideBar from "./SideBarTest";
import FileCopyIcon from "@mui/icons-material/FileCopy";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import AddIcon from "@mui/icons-material/Add";
import { DataGrid, GridColDef } from "@mui/x-data-grid";

const rows = [
  {
    id: 1,
    document: "Standard Operating Procedure 1",
    version: "1.0",
    user: "Esther Howard",
    status: "OVERDUE",
  },
  {
    id: 2,
    document: "Standard Operating Procedure 1",
    version: "1.0",
    user: "Robert Fox",
    status: "PENDING",
  },
  {
    id: 3,
    document: "Standard Operating Procedure 1",
    version: "1.0",
    user: "Wade Warren",
    status: "PENDING",
  },
  {
    id: 4,
    document: "Standard Operating Procedure 1",
    version: "1.0",
    user: "Guy Hawkins",
    status: "COMPLETED",
  },
  {
    id: 5,
    document: "User Needs 1",
    version: "1.1",
    user: "Robert Fox",
    status: "COMPLETED",
  },
];

const columns: GridColDef[] = [
  { field: "document", headerName: "Document", flex: 1 },
  { field: "version", headerName: "Version", flex: 1 },
  { field: "user", headerName: "User", flex: 1 },
  {
    field: "status",
    headerName: "Status",
    flex: 1,
    renderCell: (params) => {
      // Define manual colors for each status
      const color =
        params.value === "OVERDUE"
          ? "#41729f" // Red
          : params.value === "PENDING"
          ? "#c3e0e5" // Orange
          : "#27374d"; // Green

      return (
        <Typography
          variant="body2"
          sx={{
            fontWeight: "bold",
            color: color,
            textTransform: "uppercase",
          }}
        >
          {params.value}
        </Typography>
      );
    },
  },
];

const Training = () => {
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
      }}
    >
      <SideBar />
      <Box
        sx={{
          height: "92vh",
          width: "100vw",
          borderRadius: "10px",
          bgcolor: "#ffffff",
          boxShadow: "10",
          padding: "10px",
          overflow: "scroll",
        }}
      >
        <Box
          sx={{
            border: "1px solid grey",
            borderRadius: "10px",
            padding: "10px",
            bgcolor: "#f0f3f7",
          }}
        >
          <Typography sx={{ paddingBottom: "10px", color: "#27374d" }}>
            Documents not included in training policies
          </Typography>
          <Box
            sx={{
              // border: "1px  solid #27374d",
              borderRadius: "10px 10px 0px 0px",
              bgcolor: "#dde6ed",
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Box sx={{ display: "flex" }}>
                <FileCopyIcon sx={{ fontSize: "20px" }} />
                <Typography sx={{ fontSize: "13px" }}>DN-101, V2.5</Typography>
              </Box>
              <Button
                variant="contained"
                sx={{ bgcolor: "#27374d", fontSize: "10px" }}
              >
                Setup Training
              </Button>
            </Box>
          </Box>
          <Box sx={{ borderTop: "1px solid #27374d", bgcolor: "#dde6ed" }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Box sx={{ display: "flex" }}>
                <FileCopyIcon sx={{ fontSize: "20px" }} />
                <Typography sx={{ fontSize: "13px" }}>DN-101, V2.5</Typography>
              </Box>
              <Button
                variant="contained"
                sx={{ bgcolor: "#27374d", fontSize: "10px" }}
              >
                Setup Training
              </Button>
            </Box>
          </Box>
          <Box
            sx={{
              borderTop: "1px solid #27374d",
              borderRadius: "0px 0px 10px 10px",
              bgcolor: "#dde6ed",
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Box sx={{ display: "flex" }}>
                <FileCopyIcon sx={{ fontSize: "20px" }} />
                <Typography sx={{ fontSize: "13px" }}>DN-101, V2.5</Typography>
              </Box>
              <Button
                variant="contained"
                sx={{ bgcolor: "#27374d", fontSize: "10px" }}
              >
                Setup Training
              </Button>
            </Box>
          </Box>
        </Box>
        <Box
          sx={{
            border: "1px solid grey",
            borderRadius: "10px",
            display: "flex",
            flexDirection: { sm: "row", xs: "column" },
            alignItems: "center",
            justifyContent: "space-between",
            padding: "10px",
            marginTop: "10px",
            bgcolor: "#f0f3f7",
          }}
        >
          <Box>
            <Typography sx={{ color: "#27374d", fontWeight: "bold" }}>
              Completion Rates
            </Typography>
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <Box>Circle</Box>
              <Box>
                <Box sx={{ color: "#27374d" }}>324</Box>
                <Typography>Training Assignments</Typography>
              </Box>
            </Box>
          </Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              justifyContent: "flex-end",
              width: { xs: "300px", sm: "600px", md: "400px" },
            }}
          >
            <Box>
              <FormControl
                sx={{
                  height: "30px",
                  marginRight: "15px",
                  "& .MuiOutlinedInput-root": {
                    width: "100px",
                    height: "25px",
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
              <FormControl
                sx={{
                  height: "30px",

                  "& .MuiOutlinedInput-root": {
                    width: "100px",
                    height: "25px",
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
                  All Groups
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
            <Grid container sx={{ width: "100%", marginTop: "10px" }}>
              <Grid
                xs={3}
                item
                sx={{
                  borderRight: "1px solid lightgrey",
                  display: "flex",
                  flexDirection: "column",
                  alignItem: "center",
                  justifyItems: "end",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "flex-end",
                    fontSize: "15px",
                    color: "#27374d",
                  }}
                >
                  100
                </Box>
                <Typography
                  sx={{
                    display: "flex",
                    justifyContent: "flex-end",
                    fontSize: "14px",
                    color: "#41729f",
                  }}
                >
                  Overdue
                </Typography>
              </Grid>
              <Grid
                xs={3}
                item
                sx={{
                  borderRight: "1px solid lightgrey",
                  display: "flex",
                  flexDirection: "column",
                  alignItem: "center",
                  justifyItems: "end",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "flex-end",
                    fontSize: "15px",
                    color: "#27374d",
                  }}
                >
                  100
                </Box>
                <Typography
                  sx={{
                    display: "flex",
                    justifyContent: "flex-end",
                    fontSize: "14px",
                    color: "#41729f",
                  }}
                >
                  Overdue
                </Typography>
              </Grid>
              <Grid
                xs={3}
                item
                sx={{
                  borderRight: "1px solid lightgrey",
                  display: "flex",
                  flexDirection: "column",
                  alignItem: "center",
                  justifyItems: "end",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "flex-end",
                    fontSize: "15px",
                    color: "#27374d",
                  }}
                >
                  100
                </Box>
                <Typography
                  sx={{
                    display: "flex",
                    justifyContent: "flex-end",
                    fontSize: "14px",
                    color: "#41729f",
                  }}
                >
                  Overdue
                </Typography>
              </Grid>
              <Grid
                xs={3}
                item
                sx={{
                  borderRight: "1px solid lightgrey",
                  display: "flex",
                  flexDirection: "column",
                  alignItem: "center",
                  justifyItems: "end",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "flex-end",
                    fontSize: "15px",
                    color: "#27374d",
                  }}
                >
                  100
                </Box>
                <Typography
                  sx={{
                    display: "flex",
                    justifyContent: "flex-end",
                    fontSize: "14px",
                    color: "#41729f",
                  }}
                >
                  Overdue
                </Typography>
              </Grid>
            </Grid>
          </Box>
        </Box>
        <Box
          sx={{
            border: "1px solid grey",
            borderRadius: "10px",
            padding: "10px",
            marginTop: "10px",
            bgcolor: "#f0f3f7",
          }}
        >
          <Box sx={{ padding: 2 }}>
            <Box
              sx={{
                display: "flex",
                flexDirection:{xs:'column',sm:'row'},
                justifyContent: "space-between",
                alignItems: "center",
                mb: 1,
                // border: "1px solid black",
                // height: "",
              }}
            >
              <Typography variant="h6" sx={{fontWeight:'bold',color:'#27374d'}}>Assignments</Typography>
              <Box sx={{ display: "flex",flexDirection:{xs:'column',sm:'row'}, gap: 1, }}>
                <TextField
                  size="small"
                  placeholder="Search..."
                  variant="outlined"
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      height: "30px",
                      borderColor:'grey' // Set the height for the input field
                    },
                    "& .MuiOutlinedInput-input": {
                      padding: "5px 10px", // Adjust padding to fit within the new height
                    },
                  }}
                />
                <Button
                  startIcon={<FilterAltIcon />}
                  variant="outlined"
                  sx={{
                    color: "#27374d",
                    borderColor: "#27374d",
                    height: "30px",
                  }}
                >
                  Filters
                </Button>
                <Button
                  startIcon={<AddIcon />}
                  variant="contained"
                  sx={{ bgcolor: "#27374d", height: "30px " ,fontSize:{xs:'15px',sm:'10px',md:'12px',lg:'13px',xl:'15px'}}}
                >
                  Create Assignments
                </Button>
              </Box>
            </Box>
            <DataGrid
              sx={{ width: "100%", bgcolor: "white" ,boxShadow:5,color:'#27374d',
                "& .MuiDataGrid-row:hover": {
                  bgcolor: "#f0f3f7", // Background color when hovered
                  cursor: "pointer", // Change cursor to pointer
                },
                "& .MuiDataGrid-row.Mui-selected": {
                  border: "1px solid #27374d", // Background color when clicked (selected)
                  // "&:hover": {
                  //   bgcolor: "#b3daff", // Change color when clicked and hovered
                  // },
                },
              }}
              rows={rows}
              columns={columns}
              hideFooter
              autoHeight
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Training;
