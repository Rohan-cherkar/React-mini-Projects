import { useState } from "react";
import { DiApple } from "react-icons/di";
import { IoLogoTwitter } from "react-icons/io";
import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa6";
import Chip from "@mui/material/Chip";
import { styled } from "@mui/material/styles";
import Divider from "@mui/material/Divider";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import "./Option.css";

import Option from "./Option";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="app">
      <div className="container">
        <IoLogoTwitter
          style={{ width: "30px", height: "30px", color: "#3e65fe" }}
        />
        <h2>Sign In</h2>
        <Option
          icon={<FcGoogle className="icon" />}
          desctiption={"Sign in with Google"}
        />
        <br />
        <Option
          icon={<FaApple className="icon" />}
          desctiption={"Sign in with Apple"}
        />
        <Divider
          sx={{
            margin: "15px",
          }}
        >
          <Chip label="or" size="small" />
        </Divider>
        <TextField
          sx={{ width: "300px" }}
          id="utlined-basico"
          label="Phone Email or Username"
          variant="outlined"
        />
        <Button
          sx={{ backgroundColor: "black", color: "white" }}
          className="CircularEnd"
          variant="contained"
        >
          Next
        </Button>
        <Option
         
          desctiption={"Forget Password"}
        />
        <h4 style={{margin:"15px"}}>Don't have an account? <a href="/">Sign Up</a></h4>
      </div>
    </div>
  );
}

export default App;
