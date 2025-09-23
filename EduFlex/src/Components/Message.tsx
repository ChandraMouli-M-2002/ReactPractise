import React from "react";
import {
  Box,
  Button,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
  Typography,
} from "@mui/material";
import SideBar from "./SideBarTest";
import AddModeratorRoundedIcon from "@mui/icons-material/AddModeratorRounded";
import PrivacyTipTwoToneIcon from "@mui/icons-material/PrivacyTipTwoTone";
import AttachFileRoundedIcon from "@mui/icons-material/AttachFileRounded";
import StarRoundedIcon from "@mui/icons-material/StarRounded";

const Message = () => {
  const [age, setAge] = React.useState("");

  const handleChange = (event: SelectChangeEvent) => {
    setAge(event.target.value);
  };

  const message: Array<{
    icon: React.ReactNode;
    ty1: string;
    ty2: string;
    ty3: string;
    tim: string;
  }> = [
    {
      icon: <AddModeratorRoundedIcon />,
      ty1: "Owen",
      ty2: "One Medical",
      ty3: "You have a new reply",
      tim: "3:12 PM",
    },
    {
      icon: <AddModeratorRoundedIcon />,
      ty1: "Owen",
      ty2: "Company",
      ty3: "You have a new reply",
      tim: "3:12 PM",
    },
    {
      icon: <AddModeratorRoundedIcon />,
      ty1: "Owen",
      ty2: "Medical",
      ty3: "You have a new reply",
      tim: "3:12 PM",
    },
    // { icon:<AddModeratorRoundedIcon />, ty1:"Dog Trainer" ,ty2:'Office',ty3:'You have a new reply',tim:'3:12 PM' },
  ];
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
          overflow: "scroll",
          width: "100vw",
          borderRadius: "10px",
          bgcolor: "#ffffff",
          boxShadow: "10",
          padding: "10px",
        }}
      >
        <Typography
          sx={{
            fontWeight: "bold",
            fontSize: { xs: "20px", sm: "30px" },
            color: " #3e5d75",
          }}
        >
          Messages
        </Typography>
        <Grid container>
          <Grid
            xs={3.8}
            item
            sx={{
              border: "1px solid #e0e0de",
              borderRadius: "10px",
              padding: "10px",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-evenly",
              flexDirection: "column",
              marginRight: "25px",
            }}
          >
            <Box sx={{ padding: "5px" }}>
              <Button
                variant="contained"
                sx={{
                  bgcolor: "#27374d",
                  width: { xs: "50px", sm: "100px" },
                  fontSize: { xs: "10px", sm: "15px" },
                }}
              >
                Inbox
              </Button>
              <Button
                variant="outlined"
                sx={{
                  color: "#27374d",
                  border: "1px solid #27374d",
                  width: { xs: "50px", sm: "100px" },
                  fontSize: { xs: "10px", sm: "15px" },
                }}
              >
                Unread
              </Button>
            </Box>
            <FormControl
              sx={{
                height: "30px",
                width: "97%",
                padding: "5px",
                "& .MuiOutlinedInput-root": {
                  width: "100%",
                  height: "30px",
                  borderRadius: "3px",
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
                Inbox
              </InputLabel>
              <Select
                labelId="demo-select-small-label"
                id="demo-select-small"
                sx={{ width: "100%" }}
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
            <Grid container>
              {message.map((item) => (
                <Grid
                  item
                  xs={12}
                  sx={{
                    border: "1px solid #e0e0de",
                    borderRadius: "10px",
                    padding: "3px",
                    display: "flex",
                    flexDirection: { xs: "column", sm: "row" },
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: "10px",
                  }}
                >
                  <Box sx={{ color: "#3e5d75" }}>{item.icon}</Box>
                  <Box>
                    <Typography
                      sx={{
                        fontWeight: "bold",
                        fontSize: { xs: "20px", lg: "30px" },
                        color: " #3e5d75",
                      }}
                    >
                      {item.ty1}
                    </Typography>
                    <Typography
                      sx={{
                        fontWeight: "bold",
                        fontSize: { xs: "10px", sm: "15px" },
                        color: " grey",
                      }}
                    >
                      {item.ty2}
                    </Typography>
                    <Typography
                      sx={{
                        fontWeight: "bold",
                        fontSize: { xs: "10px", sm: "10px" },
                        color: " grey",
                      }}
                    >
                      {item.ty3}
                    </Typography>
                  </Box>
                  <Typography
                    sx={{
                      fontWeight: "bold",
                      fontSize: { xs: "10px", sm: "15px" },
                      color: " grey",
                    }}
                  >
                    {item.tim}
                  </Typography>
                </Grid>
              ))}
            </Grid>
          </Grid>
          <Grid
            item
            xs={3.8}
            sx={{
              border: "1px solid #e0e0de",
              borderRadius: "10px",
              padding: "10px",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-evenly",
              flexDirection: "column",
              marginRight: "25px",
            }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Box>
                <Typography
                  sx={{
                    fontWeight: "bold",
                    fontSize: { xs: "10px", sm: "15px" },
                    color: " #3e5d75",
                  }}
                >
                  Custome Service Representative
                </Typography>
                <Typography
                  sx={{
                    fontWeight: "bold",
                    fontSize: { xs: "5px", sm: "12px" },
                    color: " grey",
                  }}
                >
                  Way Fair
                </Typography>
              </Box>
              <PrivacyTipTwoToneIcon sx={{ color: "#3e5d75" }} />
            </Box>
            <Typography
              sx={{
                border: "1px solid grey",
                borderRadius: "5px",
                fontSize: "15px",
                padding: "5px",
                color: "grey",
                bgcolor: "#e7f2f9",
              }}
            >
              You applied to this position on 19,2023
            </Typography>
            <Typography sx={{ color: "grey" }}>
              -------------------Thursday------------------
            </Typography>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "10px",
                paddingBottom: "55px",
              }}
            >
              <AddModeratorRoundedIcon sx={{ color: "#3e5d75" }} />
              <Box>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Typography
                    sx={{
                      fontWeight: "bold",
                      fontSize: { xs: "15px", lg: "20px" },
                      color: " #3e5d75",
                    }}
                  >
                    illias Maih
                  </Typography>
                  <Typography
                    sx={{
                      fontWeight: "bold",
                      fontSize: { xs: "5px", sm: "10px" },
                      color: " grey",
                    }}
                  >
                    2:12 PM
                  </Typography>
                </Box>
                <Typography
                  sx={{
                    // fontWeight: "bold",
                    fontSize: { xs: "8px", sm: "10px" },
                    color: " grey",
                  }}
                >
                  Hi jobby,
                  <br />
                  Thank you for applying Home Delivery Driver at Wayfair. You
                  work experience seem like a good fit for the position. Would
                  love to talk more with you about the position.Do you have time
                  next week? Looking forward to it.
                </Typography>
              </Box>
            </Box>
            <Box
              sx={{
                borderBottom: "1px solid grey",
                width: { xs: "70px", sm: "150px", md: "200px", lg: "270px" },
              }}
            ></Box>
            <Box
              sx={{
                width: "100%",
                height: "19vh",
                marginTop: "3px",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                justifyContent: "space-around",
              }}
            >
              <Typography sx={{ fontSize: { xs: "10px", sm: "20px" } }}>
                Write your message
              </Typography>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  alignItems: "center",
                  justifyContent: "space-between",
                  width: "100%",
                }}
              >
                <AttachFileRoundedIcon />
                <Button
                  variant="contained"
                  sx={{
                    bgcolor: "#27374d",
                    width: { xs: "30px", sm: "70px" },
                    fontSize: { xs: "10px", sm: "15px" },
                    marginRight: "10px",
                  }}
                >
                  Send
                </Button>
              </Box>
            </Box>
          </Grid>
          <Grid
            item
            xs={3.8}
            sx={{
              border: "1px solid #e0e0de",
              borderRadius: "10px",
              padding: "5px",
              height: "82.5%",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-evenly",
              flexDirection: "column",
            }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection:{xs:'column',sm:'row'},
                justifyContent: "space-around ",
                alignItems: "center",
                padding: "5px",
                // paddingBottom: "55px",
                // border:'1px solid black',
                width: "100%",
              }}
            >
              <AddModeratorRoundedIcon sx={{ color: "#3e5d75" }} />
              <Box>
                <Typography
                  sx={{
                    fontWeight: "bold",
                    fontSize: { xs: "15px", lg: "20px" },
                    color: " #3e5d75",
                  }}
                >
                  Customer Service
                </Typography>

                <Box sx={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
                  <Typography
                    sx={{
                      // fontWeight: "bold",
                      fontSize: { xs: "8px", sm: "12px" },
                      color: " grey",
                    }}
                  >
                    Wayfair
                  </Typography>
                  <Box sx={{display:'flex',alignItems:'center'}}> 3.6 <StarRoundedIcon sx={{ color: "#3e5d75" }} /></Box>
                  
                </Box>
                <Typography
                  sx={{
                    // fontWeight: "bold",
                    fontSize: { xs: "8px", sm: "10px" },
                    color: " grey",
                  }}
                >
                  Austin. TX
                </Typography>
              </Box>
            </Box>
            <Box
              sx={{
                borderBottom: "1px solid grey",
                width: { xs: "70px", sm: "150px", md: "200px", lg: "270px" },
              }}
            ></Box>
            <Box sx={{width:'100%',padding:'10px'}}>
              <Box sx={{padding:'10px'}} >
                <Typography sx={{fontSize:'15px',}}>Job Type</Typography>
                <Typography sx={{color:'grey',fontSize:'12px'}}>Full-time</Typography>
              </Box>
              <Box sx={{padding:'10px'}} >
                <Typography sx={{fontSize:'15px',}}>Salary</Typography>
                <Typography sx={{color:'grey',fontSize:'12px'}}>$60 an hour</Typography>
              </Box>
              <Box sx={{padding:'10px'}} >
                <Typography sx={{fontSize:'15px',}}>Job Shift</Typography>
                <Typography sx={{color:'grey',fontSize:'12px'}}>Monday trough Friday</Typography>
              </Box>
              <Typography sx={{color:' #3e5d75',padding:'10px',fontSize:{sm:'10px',md:'15px'}}}>View Full Job Description</Typography>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default Message;
