import React, { useState, useEffect } from "react";
import {
  Box,
  Button,
  Typography,
  TextField,
  Grid,
  IconButton,
  InputAdornment,
} from "@mui/material";
// import signup from "../assets/signup.svg";
import { useFormik } from "formik";
import { useNavigate } from "react-router-dom";
import * as Yup from "yup";
import { VisibilityOff, Visibility } from "@mui/icons-material";
import Signup from '../assets/Sign Up.png'

const SignUp: React.FC = () => {
  const navigate = useNavigate();
  interface User {
    email: string;
    password: string;
  }

  const [data, setData] = useState<User[]>([]);
  const [email, setEmail] = useState("");

  useEffect(() => {
    const storedData = localStorage.getItem("user");
    if (storedData) {
      setData(JSON.parse(storedData));
    }
  }, []);

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: Yup.object({
      email: Yup.string().email("Invalid email address").required("Required"),
      password: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .matches(/[a-z]/, "Password must contain at least one letter (a-z)")
        .matches(/[!@#$%^&*(),.?":{}|<>]/, "Password must contain at least one special character")
        .required("Required"),
    }),
    onSubmit: (values) => {
      if (values.email && values.password) {
        if (!localStorage.getItem("user")) {
          localStorage.setItem(
            "user",
            JSON.stringify([{ email: values.email, password: values.password }])
          );
          navigate("/", { state: values.email });
        } else {
          for (let val of data) {
            setEmail(val.email);
            if (val.email.includes(values.email)) {
              alert("User already exists");
              navigate("/", { state: values.email });
              return true;
            }
          }
          if (email !== values.email) {
            localStorage.setItem(
              "user",
              JSON.stringify([
                ...data,
                { email: values.email, password: values.password },
              ])
            );
            navigate("/", { state: values.email });
          } else {
            alert("User doesn't exist");
          }
        }
      }
    },
  });

  const [showPassword, setShowPassword] = useState(true);

  const handleTogglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <Box sx={{height:{xs:'100%',sm:'95vh'},display:'flex',alignItems:'center',justifyContent:'center'}}>
    <Box
      sx={{
        width: "90%",
          // maxWidth: "1000px",
          height:{xs:'90%',sm:'400px',md:'450px'},
          padding: "20px",
          backgroundColor: "white",
          borderRadius: "10px",
          boxShadow: 2,
          display: "flex",
          flexDirection:{xs:'column',sm:'row'},
          alignItems: "center",
          justifyContent: "space-evenly",
      }}
    >
      <Box
      component="img"
      src={Signup}
      sx={{
        width: { xs: '100%', sm: '300px',md:'550px' },
      }}
    />
      <Box>
      <form
        onSubmit={formik.handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "16px",
        }}
      >
        <Typography variant="h4" textAlign="center" gutterBottom fontFamily={'revert-layer'}>
          Sign Up
        </Typography>
        {/* Email Field */}
        <TextField
          label="Email"
          type="email"
          fullWidth
          variant="outlined"
          name="email"
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.email && Boolean(formik.errors.email)}
          helperText={formik.touched.email && formik.errors.email}
        />
        {/* Password Field */}
        <TextField
          label="Password"
          type={showPassword ? "text" : "password"} // Toggles between text and password
          fullWidth
          variant="outlined"
          name="password"
          value={formik.values.password}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.password && Boolean(formik.errors.password)}
          helperText={formik.touched.password && formik.errors.password}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={handleTogglePasswordVisibility} edge="end">
                  {showPassword ? <Visibility /> : <VisibilityOff />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: "16px",
          }}
        >
          <Button
            variant="contained"
            color="primary"
            type="submit"
            sx={{ marginRight: "8px",backgroundColor: "#3e5d75"  }}
          >
            Create Account
          </Button>
          <Button
            variant="outlined"
            color="primary"
            sx={{color:'#3e5d75',borderColor:'#3e5d75'}}
            onClick={() => navigate("/")}
            // sx={{ flexGrow: 1 }}
          >
            Back
          </Button>
        </Box>
      </form>
      </Box>
    </Box>
    </Box>
  );
};

export default SignUp;
