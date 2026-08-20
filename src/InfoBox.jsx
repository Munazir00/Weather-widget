import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";

import "./InfoBox.css";

import ThunderstormIcon from "@mui/icons-material/Thunderstorm";
import AcUnitIcon from "@mui/icons-material/AcUnit";
import WbSunnyIcon from "@mui/icons-material/WbSunny";

export default function InfoBox({ info }) {

  const HOT_URL =
    "https://plus.unsplash.com/premium_photo-1688431299319-7ce033d81c18?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8aG90JTIwbmF0dXJlfGVufDB8fDB8fHww";

  const COLD_URL =
    "https://images.unsplash.com/photo-1613677935900-7934e11a3aa0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGNvbGQlMjBuYXR1cmV8ZW58MHx8MHx8fDA%3D";

  const RAIN_URL =
    "https://images.unsplash.com/photo-1715731455468-ab954c10410b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjN8fHJhaW4lMjBuYXR1cmV8ZW58MHx8MHx8fDA%3D";

  return (
    <div className="InfoBox">
      <div className="cardContainer">
        <Card sx={{ maxWidth: 345 }}>
          <CardMedia
            sx={{ height: 140 }}
            image={
              info.humidity > 80
                ? RAIN_URL
                : info.temp > 20
                ? HOT_URL
                : COLD_URL
            }
            title="weather"
          />

          <CardContent>
            <Typography
              gutterBottom
              variant="h5"
              component="div"
            >
              {info.city}

              {info.humidity > 80 ? (
                <ThunderstormIcon />
              ) : info.temp > 20 ? (
                <WbSunnyIcon />
              ) : (
                <AcUnitIcon />
              )}
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              component="div"
            >
              <p>Temperature = {info.temp}&deg;C</p>

              <p>Humidity = {info.humidity}</p>

              <p>Min Temp = {info.tempMin}&deg;C</p>

              <p>Max Temp = {info.tempMax}&deg;C</p>

              <p>
                The weather can be described as{" "}
                <i>{info.weather}</i> and feels like{" "}
                {info.feelsLike}&deg;C
              </p>
            </Typography>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}