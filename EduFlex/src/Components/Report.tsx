import React from "react";
import { Box, Card, CardContent, Grid, Typography } from "@mui/material";
import SideBar from "./SideBarTest";
import dayjs, { Dayjs } from "dayjs";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import PeopleIcon from '@mui/icons-material/People';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const barChartData = [
  { date: "2 Jan", Order: 1000, Sales: 25000 },
  { date: "3 Jan", Order: 700, Sales: 15000 },
  { date: "4 Jan", Order: 900, Sales: 20000 },
  { date: "5 Jan", Order: 800, Sales: 18000 },
  { date: "6 Jan", Order: 750, Sales: 17000 },
  { date: "7 Jan", Order: 600, Sales: 12000 },
  { date: "8 Jan", Order: 1100, Sales: 26000 },
];

const lineChartData = [
  { day: "SAT", Sales: 5000, Profit: 5 },
  { day: "SUN", Sales: 7000, Profit: 10 },
  { day: "MON", Sales: 8000, Profit: 15 },
  { day: "TUE", Sales: 6500, Profit: 8 },
  { day: "WED", Sales: 5500, Profit: 6 },
  { day: "THU", Sales: 7500, Profit: 18 },
  { day: "FRI", Sales: 4500, Profit: 3 },
];

const Report = () => {
  
  const cards: Array<{
    icon: React.ReactNode;
    t1: string;
    t2: string;
    num: string;
  }> = [
    { icon: <PeopleIcon/>, t1: "$35.546",t2:"Today's sale",num:'16%' },
    { icon: <PeopleIcon/>, t1: "467",t2:"Today's total orders",num:'13%' },
    { icon: <PeopleIcon/>, t1: "$1,679",t2:"Today's Revenew",num:'14%' },
    { icon: <PeopleIcon/>, t1: "$3,290",t2:"Today's Visitors",num:'2.9%' },
   
  ];

  const [value, setValue] = React.useState<Dayjs | null>(dayjs("2022-04-17"));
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
          height: "96vh",
          overflow:'scroll',
          width: "100vw",
          borderRadius: "10px",
          bgcolor: "#ffffff",
          boxShadow: "10",
          // padding: "10px",
        }}
      >
        <Box
          sx={{
            // border: "1px solid black",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "10px",
          }}
        >
          <Typography
            sx={{ fontWeight: "bold", fontSize: {xs:'20px',sm:'30px'}, color: " #3e5d75" }}
          >
            Order statistics
          </Typography>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              flexDirection: "column",
              // padding: 4,
              // gap: 2,
            }}
          >
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DemoContainer components={["DatePicker", "DatePicker"]}>
                <DatePicker
                  label="Start Date"
                  defaultValue={dayjs("2022-04-17")}
                  sx={{
                    width: "200px",
                    color:'#3e5d75',
                    "& .MuiInputBase-input": {
                      height: "20px",
                      fontSize: "16px",
                      padding: "10px",
                      color:'#3e5d75',

                    },
                    "& .MuiFormLabel-root": {
                      fontSize: "14px",
                      color:'#3e5d75',
                      

                    },
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "8px",
                      transition: "all 0.3s ease", // Smooth transition for hover effects
                      "&:hover": {
                        borderColor: "blue", // Change border color on hover
                        backgroundColor: "#dde6ed", // Light blue background on hover
                      },
                    },
                  }}
                />
                <DatePicker
                  label="End Date"
                  value={value}
                  onChange={(newValue) => setValue(newValue)}
                  sx={{
                    width: "200px",
                    "& .MuiInputBase-input": {
                      height: "20px",
                      fontSize: "16px",
                      padding: "10px",
                    color:'#3e5d75',

                    },
                    "& .MuiFormLabel-root": {
                      fontSize: "14px",
                      color: "gray",
                    },
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "8px",
                      transition: "all 0.3s ease", // Smooth transition for hover effects
                      "&:hover": {
                        borderColor: "blue", // Change border color on hover
                        backgroundColor: "#dde6ed", // Light blue background on hover
                      },
                    },
                  }}
                />
              </DemoContainer>
            </LocalizationProvider>
          </Box>
        </Box>
        <Grid  container  sx={{padding:'10px 0px 10px 10px'}}>
        {cards.map((cards) => (
                 <Grid item xs={2.880} sx={{border:'1px solid grey',display:'flex',justifyContent:'space-between',padding:'5px',borderRadius:'10px',bgcolor:'#dde6ed',marginRight:'10px',flexDirection:{xs:'column',md:'row'},marginBottom:'5px'}}>
                      <Box>
                        {cards.icon}
                        <Typography sx={{ fontWeight: "bold", fontSize: {md:"20px",lg:'30px'}, color: " #3e5d75" }} >{cards.t1}</Typography>
                        <Typography sx={{color:'grey',fontSize: {xs:"10px",sm:'20px'} }}>{cards.t2}</Typography>
                      </Box>
                      <Box sx={{display:'flex',alignItems:'flex-end'}}>{cards.num}</Box>
                 </Grid>
                 ))}
        </Grid>
        {/* <Box sx={{ padding:1}}> */}
      <Grid container >
        {/* Order Statistics Card */}
        <Grid item xs={12} md={6} >
          <Card sx={{ height: "98%" ,boxShadow:'5'}}>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Order Statistics
              </Typography>
              <ResponsiveContainer width="90%" height={200}>
                <BarChart data={barChartData}   >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="Order" fill="#27374d" />
                  <Bar dataKey="Sales" fill="#dde6ed" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Sales Overview Card */}
        <Grid item xs={12} md={6} sx={{height:'100%'}}>
          <Card sx={{ height: "70%" ,boxShadow:'5'}}>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Sales Overview
              </Typography>
              <Typography variant="h4" color="green" fontWeight="bold" gutterBottom sx={{color:'#3e5d75'}}>
                $68,873.24 <Typography variant="caption" color="success.main">(↑ 20%)</Typography>
              </Typography>
              <ResponsiveContainer width="90%" height={150}>
                <LineChart data={lineChartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <Tooltip />
                  <Legend />
                  <Line yAxisId="left" type="monotone" dataKey="Sales" stroke="#27374d" />
                  <Line yAxisId="right" type="monotone" dataKey="Profit" stroke="#dde6ed" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    {/* </Box> */}
      </Box>
    </Box>
  );
};

export default Report;
