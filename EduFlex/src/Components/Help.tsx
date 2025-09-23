import React from "react";
import { Box, Button, Grid, TextField, Typography } from "@mui/material";
import SideBar from "./SideBarTest";
// import Background from "../assets/background.png";
import ArrowCircleRightRoundedIcon from "@mui/icons-material/ArrowCircleRightRounded";

const Help = () => {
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
          overflow:'scroll',
          width: "100vw",
          borderRadius: "10px",
          bgcolor: "#ffffff",
          boxShadow: "10",
          padding: "10px",
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "column", md: "row" },
            alignItems: "center",
            justifyContent: "space-around",
            borderRadius: "10px",
          }}
        >
          <Box sx={{ marginBottom: "10px" }}>
            <Typography
              sx={{
                fontWeight: "bold",
                fontSize: { xs: "20px", sm: "50px" },
                color: " #3e5d75",
              }}
            >
              Contact Us
            </Typography>
            <Typography
              sx={{
                fontWeight: "bold",
                fontSize: { xs: "10px", sm: "12px" },
                color: " grey",
              }}
            >
              Using ChatCloud? Sign in so we can contact you for support. <br />
              If that's not possible, send us your request manually.
            </Typography>
          </Box>
          <Box
            sx={{
              border: "1px solid #e0e0de",
              boxShadow: 5,
              padding: "10px",
              borderRadius: "10px",
              width: {
                xs: "80%",
                sm: "430px",
              },
            }}
          >
            <Typography
              sx={{
                fontWeight: "bold",
                fontSize: { xs: "10px", sm: "15px" },
                color: " #3e5d75",
              }}
            >
              Your Email Address
            </Typography>
            <TextField
              variant="outlined"
              placeholder="Enter your email "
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
                  width: "100%",
                  height: "30px",
                  borderRadius: "5px",
                  border: "1px solid #e0e0de",
                  backgroundColor: "#e7f2f9",
                },
              }}
            />
            <Box>
              <Button
                variant="outlined"
                sx={{
                  borderColor: "#e0e0de",
                  color: "#27374d",
                  fontSize: "10px",
                  margin: "7px",
                }}
              >
                Billing&Plans
              </Button>
              <Button
                variant="outlined"
                sx={{
                  borderColor: "#e0e0de",
                  color: "#27374d",
                  fontSize: "10px",
                  margin: "7px",
                }}
              >
                Connection
              </Button>
              <Button
                variant="outlined"
                sx={{
                  borderColor: "#e0e0de",
                  color: "#27374d",
                  fontSize: "10px",
                  margin: "7px",
                }}
              >
                Channels
              </Button>
              <Button
                variant="outlined"
                sx={{
                  borderColor: "#e0e0de",
                  color: "#27374d",
                  fontSize: "10px",
                  margin: "7px",
                }}
              >
                SignUp
              </Button>
            </Box>
            <Typography sx={{ color: "grey" }}>
              -------------------------------------or-------------------------------------
            </Typography>
            <Typography
              sx={{
                fontWeight: "bold",
                fontSize: { xs: "10px", sm: "15px" },
                color: " #3e5d75",
              }}
            >
              Can't find above?Tell us below:
            </Typography>
            <TextField
              variant="outlined"
              placeholder="Enter your Topic "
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
                // "&:hover .MuiSvgIcon-root": {
                //   transform: "scale(1.2)",
                //   transition: "transform 0.3s ease-in-out",
                // },
                borderRadius: "10px",
                "& .MuiOutlinedInput-root": {
                  width: "100%",
                  height: "30px",
                  borderRadius: "5px",
                  border: "1px solid #e0e0de",
                  backgroundColor: "#e7f2f9",
                },
              }}
            />
            <br />
            <Button
              variant="contained"
              sx={{ width: "100%", marginTop: "5px", bgcolor: "#27374d" }}
            >
              Send Your Request
            </Button>
          </Box>
        </Box>
        <Box >
          <Box>
            <Typography
              sx={{
                fontWeight: "bold",
                fontSize: { xs: "20px", sm: "30px" },
                color: " #3e5d75",
              }}
            >
              Need Help?
            </Typography>
            <Typography
              sx={{
                fontWeight: "bold",
                fontSize: { xs: "10px", sm: "10px" },
                color: " grey",
              }}
            >
              Want answer right away? Select your reference below for our
              answers.
            </Typography>
          </Box>
          <Grid container sx={{ padding: "10px" }}>
            <Grid item xs={3.80} sx={{ border: "1px solid #e0e0de",borderRadius:"10px",marginRight:'2%'}}>
              <ArrowCircleRightRoundedIcon />
              <Typography
                sx={{
                  fontWeight: "bold",
                  fontSize: { xs: "20px", sm: "30px" },
                  color: " #3e5d75",
                }}
              >
                Getting Started
              </Typography>
              <Typography
                sx={{
                  fontWeight: "bold",
                  fontSize: { xs: "10px", sm: "10px" },
                  color: " grey",
                }}
              >
                Everythin you need to know to get started and get to work in
                ChatCloud
              </Typography>
            </Grid>
            <Grid item xs={3.80} sx={{ border: "1px solid #e0e0de",borderRadius:"10px",marginRight:'2%'}}>
              <ArrowCircleRightRoundedIcon />
              <Typography
                sx={{
                  fontWeight: "bold",
                  fontSize: { xs: "20px", sm: "30px" },
                  color: " #3e5d75",
                }}
              >
                Admin Settings
              </Typography>
              <Typography
                sx={{
                  fontWeight: "bold",
                  fontSize: { xs: "10px", sm: "10px" },
                  color: " grey",
                }}
              >
                Learn how to manage your current workspace or your enterprise space.
              </Typography>
            </Grid>
            <Grid item xs={3.80} sx={{ border: "1px solid #e0e0de",borderRadius:"10px",}}>
              <ArrowCircleRightRoundedIcon />
              <Typography
                sx={{
                  fontWeight: "bold",
                  fontSize: { xs: "20px", sm: "30px" },
                  color: " #3e5d75",
                }}
              >
                Server Setup
              </Typography>
              <Typography
                sx={{
                  fontWeight: "bold",
                  fontSize: { xs: "10px", sm: "10px" },
                  color: " grey",
                }}
              >
               Collect, Simplify, and automate. Discover the power of apps and tools
              </Typography>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </Box>
  );
};

export default Help;
