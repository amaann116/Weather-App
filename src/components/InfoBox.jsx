import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';


const InfoBox = ({ info }) => {
    const HOT_URL = "https://images.unsplash.com/photo-1525490829609-d166ddb58678?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c2t5JTIwd2l0aCUyMHN1bnxlbnwwfHwwfHx8MA%3D%3D";

    const COLD_URL = "https://images.unsplash.com/photo-1639251488786-ae14b6a76024?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHNreSUyMHdpdGglMjBjb2xkfGVufDB8fDB8fHww";

    const RAIN_URL = "https://images.unsplash.com/uploads/14116603688211a68546c/30f8f30b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDJ8fHJhaW58ZW58MHx8MHx8fDA%3D";


    return (
        <div>
            <Card sx={{ maxWidth: 345 }}>
                <CardMedia component="img" alt="Weather-image" height="140" image={
                    info.humidity > 80 ? (RAIN_URL) : (info.temp > 15 ? HOT_URL : COLD_URL)
                } />
                <CardContent>
                    <Typography gutterBottom variant="h5" component="div">
                        {info.city} , {info.country}{" "}{info.humidity > 80 ? (<ThunderstormIcon />) : (info.temp > 15 ? <SunnyIcon /> : <AcUnitIcon />)}
                    </Typography>
                    <Typography variant="body2" color='text.secondary' component={"span"}>
                        <p>Temprature = {info.temp}&deg;c</p>
                        <p>Humidity = {info.humidity}</p>
                        <p>Min Temp. = {info.temp_min}&deg;c</p>
                        <p>Max Temp. = {info.temp_max}&deg;c</p>
                        <p>The weather can be described as <b>{info.weather}</b> and feels like {info.feels_like}&deg;C</p>
                    </Typography>
                </CardContent>
            </Card>
        </div>
    )
}

export default InfoBox;