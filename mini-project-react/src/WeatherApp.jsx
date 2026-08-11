import { useState } from "react";
import InfoBox from "./InfoBox";
import SearchBox from "./SearchBox";

export default function WeatherApp() {
  const [weather, setWeather] = useState({
    city: "",
    discription: "",
    feelLike:null ,
    humidity: null,
    temMin: null,
    temp: null,
    tempMax: null,
  });
  let updateInfo=(newInfo)=>{
    setWeather(newInfo)
  }
  return (
    <div style={{ textAlign: "center" }}>
      <h2>Weather app</h2>
      <SearchBox updateInfo={updateInfo}/>
      <InfoBox info={weather} />
    </div>
  );
}
