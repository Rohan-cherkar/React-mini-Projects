import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import "./InfoBox.css";
export default function InfoBox({info}) {
  
  const imgUrl =
    "https://images.unsplash.com/photo-1786241455839-d39081f9efd0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzfHx8ZW58MHx8fHx8";
  return (
    <div className="InfoBox">
      <div className="cardContainer">
        <Card sx={{ minWidth: 345 }}  >
          <CardMedia sx={{ height: 140 }} image={imgUrl} title="green iguana" />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div">
              {info.city}
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: "text.secondary" }}
              component={"span"}
            >
              
              <p>Temperature={info.temp}</p>
              <p>Humidity={info.humidity}</p>
              <p>Min Temperature={info.temMin}</p>
              <p>Max Temperature={info.tempMax}</p>
              <p>The Weather is <b>{info.discription}</b> and its temperature feels like {info.feelLike}</p>
            </Typography>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
