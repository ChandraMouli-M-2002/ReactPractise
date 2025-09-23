import React, { useState, useEffect } from "react";
// import login from "../assets/Login.svg";
import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  Button,
  Box,
  TextField,
  Typography,
  Grid,
  IconButton,
  InputAdornment,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import image from "../assets/Login.png";

interface UserInput {
  email: string;
  password: string;
}

const validationSchema = Yup.object({
  email: Yup.string().email("Invalid email address").required("Required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .matches(/[a-z]/, "Password must contain at least one letter (a-z)")
    .matches(
      /[!@#$%^&*(),.?":{}|<>]/,
      "Password must contain at least one special character"
    )
    .required("Required"),
});

const Login: React.FC = () => {
  const navigate = useNavigate();

  interface User {
    email: string;
    password: string;
  }
  const [data, setData] = useState<User[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const storedData = localStorage.getItem("user");
    setData(storedData ? JSON.parse(storedData) : []);
  }, []);

  const formik = useFormik<UserInput>({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      const user = data.find(
        (val) => val.email.toLowerCase() === values.email.toLowerCase()
      );

      if (!user) {
        setError("Account does not exist. !Please Create an Account");
      } else if (user.password !== values.password) {
        setError("Invalid email or password");
      } else {
        setError(null);
        formik.resetForm();
        navigate("/dashboard");
      }
    },
  });

  const [showPassword, setShowPassword] = useState(true);

  const handleTogglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        // border:'1px solid black',
        height:{xs:'100%',sm:'95vh'},
        justifyContent:'center',
        // padding:'10px'
        // overflow:'hidden'
      }}
    >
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

          // border:'1px solid black'
        }}
      >
        <Box sx={{ width: "300px" }}>
          <form
            onSubmit={formik.handleSubmit}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <Typography variant="h4" textAlign="center" marginBottom={2} sx={{fontFamily:'sans-serif'}}>
              Welcome to{" "}
              <span
                style={{
                  backgroundColor: "#dde6ed",
                  display: "inline-block",
                  color: "#3e5d75",
                  borderRadius: "5px",
                  width: "150px",
                  fontFamily:'fantasy'
                }}
              >
                EduFlex
              </span>
            </Typography>
            <TextField
              fullWidth
              label="Email"
              variant="outlined"
              name="email"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.email && Boolean(formik.errors.email)}
              helperText={formik.touched.email && formik.errors.email}
              sx={{ marginBottom: 2 }}
            />
            <TextField
              label="Password"
              type={showPassword ? "text" : "password"} // Toggles between text and password
              fullWidth
              variant="outlined"
              name="password"
              autoComplete="new-password" // Prevent password suggestions
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.password && Boolean(formik.errors.password)}
              helperText={formik.touched.password && formik.errors.password}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={handleTogglePasswordVisibility}
                      edge="end"
                    >
                      {showPassword ? <Visibility /> : <VisibilityOff />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            {error && <Typography color="error">{error}</Typography>}
            <Button
              variant="contained"
              type="submit"
              sx={{ marginY: 2, width: "100%", backgroundColor: "#3e5d75" }}
            >
              Log In
            </Button>
          </form>
          <Typography textAlign="center">
            Don't have an account?{" "}
            <Link
              to="/signup"
              style={{ textDecoration: "none", color: "#3e5d75" ,}}
            >
              Sign up here
            </Link>
          </Typography>
        </Box>

        <Box
      component="img"
      src={image}
      sx={{
        width: { xs: '100%', sm: '400px',md:'550px' },
      }}
    />
      </Box>
    </Box>
  );
};

export default Login;
