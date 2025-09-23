import React from "react";
import { Box, Grid, Typography } from "@mui/material";
import SideBar from "./SideBarTest";
import CurrencyBitcoinTwoToneIcon from '@mui/icons-material/CurrencyBitcoinTwoTone';

const Wallet = () => {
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
          overflow:"scroll",
          boxShadow: "10",
          padding: "10px",
        }}
      >
        <Typography
          variant="h5"
          fontFamily={"sans-serif"}
          sx={{ fontWeight: "bold", color: "#3e5d75" }}
        >
          Wallet
        </Typography>
        <Grid container gap={2} sx={{justifyContent:{xs:'center',sm:'flex-start'}}} >
          <Grid xs={6} sm={3} md={3} sx={{borderBottom:'1px solid lightgrey',padding:'10px'}}>
              <Typography sx={{ fontWeight: "bold", color: "#3e5d75" }}>Total Balance</Typography>
              <Typography sx={{ fontSize:{xs:'30px',sm:'20px',md:'30px'}, color: "#27374d" }}>$176,676.72</Typography>
          </Grid>
          <Grid xs={6} sm={3} md={3}   sx={{borderBottom:'1px solid lightgrey',padding:'10px'}}>
              <Typography sx={{ fontWeight: "bold", color: "#3e5d75" }}>Crypto</Typography>
              <Typography sx={{ fontSize:{xs:'30px',sm:'20px',md:'30px'}, color: "#27374d" }}>$76,676.72</Typography>
          </Grid>
          <Grid xs={6} sm={3} md={3} sx={{borderBottom:'1px solid lightgrey',padding:'10px'}}>
              <Typography sx={{ fontWeight: "bold", color: "#3e5d75" }}>Fiat</Typography>
              <Typography sx={{ fontSize:{xs:'30px',sm:'20px',md:'30px'}, color: "#27374d" }}>$100,000.72</Typography>
          </Grid>
        </Grid>
        <Grid container sx={{marginTop:'10px',display:'flex',flexDirection:{xs:'column',sm:'row'},justifyContent:'center',alignItems:'center'}}>
          <Grid item xs={2.880} sx={{borderTop:'2px solid #27374d',padding:'10px',marginRight:'10px'}}>
            <Box sx={{display:'flex'}}>
              <CurrencyBitcoinTwoToneIcon sx={{borderRadius:'50%',backgroundColor:'#dde6ed',color:'#27374d'}}/>
              <Typography sx={{ fontWeight: "bold", color: "#3e5d75" ,marginLeft:'10px'}}>Bitcoin</Typography>
            </Box>
          
          <Typography sx={{ fontSize:{xs:'30px',sm:'20px',md:'30px'}, color: "#27374d" }}>$100,000.72</Typography>
          </Grid>
          <Grid xs={2.880} sx={{borderTop:'2px solid #27374d',padding:'10px',marginRight:'10px'}}>
            <Box sx={{display:'flex'}}>
              <CurrencyBitcoinTwoToneIcon sx={{borderRadius:'50%',backgroundColor:'#dde6ed',color:'#27374d'}}/>
              <Typography sx={{ fontWeight: "bold", color: "#3e5d75" ,marginLeft:'10px'}}>Bitcoin</Typography>
            </Box>
          
          <Typography sx={{ fontSize:{xs:'30px',sm:'20px',md:'30px'}, color: "#27374d" }}>$100,000.72</Typography>
          </Grid>
          <Grid xs={2.880} sx={{borderTop:'2px solid #27374d',padding:'10px',marginRight:'10px'}}>
            <Box sx={{display:'flex'}}>
              <CurrencyBitcoinTwoToneIcon sx={{borderRadius:'50%',backgroundColor:'#dde6ed',color:'#27374d'}}/>
              <Typography sx={{ fontWeight: "bold", color: "#3e5d75" ,marginLeft:'10px'}}>Bitcoin</Typography>
            </Box>
          
          <Typography sx={{ fontSize:{xs:'30px',sm:'20px',md:'30px'}, color: "#27374d" }}>$100,000.72</Typography>
          </Grid>
          <Grid xs={2.880}sx={{borderTop:'2px solid #27374d',padding:'10px',marginRight:'10px'}}>
            <Box sx={{display:'flex'}}>
              <CurrencyBitcoinTwoToneIcon sx={{borderRadius:'50%',backgroundColor:'#dde6ed',color:'#27374d'}}/>
              <Typography sx={{ fontWeight: "bold", color: "#3e5d75" ,marginLeft:'10px'}}>Bitcoin</Typography>
            </Box>
          
          <Typography sx={{ fontSize:{xs:'30px',sm:'20px',md:'30px'}, color: "#27374d" }}>$100,000.72</Typography>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default Wallet;
