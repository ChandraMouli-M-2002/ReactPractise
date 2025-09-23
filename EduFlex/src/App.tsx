import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Dashboard from "./Components/Dashboard";
import Training from "./Components/Training";
import Report from "./Components/Report";
import Status from "./Components/Wallet";
import Message from "./Components/Message";
import Help from "./Components/Help";
import Login from "./Components/Login";
import Signup from "./Components/SignUp";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/training" element={<Training />} />
        <Route path="/report" element={<Report />} />
        <Route path="/wallet" element={<Status />} />
        <Route path="/Message" element={<Message />} />
        <Route path="/help" element={<Help />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
