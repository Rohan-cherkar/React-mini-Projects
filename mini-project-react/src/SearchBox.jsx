import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import "./SearchBox.css";
import { useState } from "react";

export default function SearchBox({updateInfo}) {
    let [city, setCity] = useState("");
  const API_URL_loc="http://api.openweathermap.org/geo/1.0/direct"
  const API_KEY="6893fde71ee1744d10ac55390631f5a3"
  const API_URL="https://api.openweathermap.org/data/2.5/weather"

  let [loc,setLoc]=useState({lat:"",lon:""})
  let getLoc= async ()=>{
    let response=await fetch(`${API_URL_loc}?q=${city}&appid=${API_KEY}`)
    let jsonRes=await response.json();
    setLoc({lat:jsonRes[0].lat,lon:jsonRes[0].lon})
    console.log(loc)
  }
  let getWhetherInfo= async ()=>{
    try{
    let M_response=await fetch(`${API_URL}?lat=${loc.lat}&lon=${loc.lon}&units=metric&appid=${API_KEY}`);
    let jsonMain=await M_response.json();
    // console.log(jsonMain);
    let result={
        city:city,
        temp:jsonMain.main.temp,
        temMin:jsonMain.main.temp_min,
        tempMax:jsonMain.main.temp_max,
        humidity:jsonMain.main.humidity,
        feelLike:jsonMain.main.feels_like,
        discription:jsonMain.weather[0].description
    }
    console.log(result)
    return result;
  }catch(err){
    setError("No such city")
  }
}

  let handleChange = (event) => {
    setCity(event.target.value);
  };

  let handleSubmit = async (event) => {
    event.preventDefault();
    let newInfo=await getWhetherInfo();
    setCity("");
    updateInfo(newInfo)
  };

  return (
    <div className="SearchBox">
      <form action="" onSubmit={handleSubmit}>
        <TextField
          required
          helperText="Please enter City name"
          id="city"
          label="Name"
          value={city}
          onChange={handleChange}
        />{" "}
        <br />
        <br />
        <Button variant="contained" color="success" onClick={getLoc}>
          Get Location
        </Button><br /><br />
        <Button variant="contained" color="success" type="submit"  >
          Search
        </Button>
        <br /><br />
      </form>
    </div>
  );
}
