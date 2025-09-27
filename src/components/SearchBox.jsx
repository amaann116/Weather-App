import { useState } from 'react'
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';

const SearchBox = ({ updateInfo }) => {
    const [city, setCity] = useState("");
    const [error, setError] = useState(false);

    const API_url = import.meta.env.VITE_API_URL;
    const API_key = import.meta.env.VITE_API_KEY;

    let getWeatherInfo = async () => {
        try {
            let response = await fetch(`${API_url}?q=${city}&appid=${API_key}&units=metric`);
            let jsonResponse = await response.json();
            let result = {
                temp: jsonResponse.main.temp,
                temp_min: jsonResponse.main.temp_min,
                temp_max: jsonResponse.main.temp_max,
                humidity: jsonResponse.main.humidity,
                feels_like: jsonResponse.main.feels_like,
                weather: jsonResponse.weather[0].description,
                city: jsonResponse.name,
                country: jsonResponse.sys.country
            };
            console.log(result);
            return result;
        } catch (err) {
            throw err;
        }
    }

    let handleChange = (event) => {
        setCity(event.target.value);
    }

    let handleSubmit = async (event) => {
        try {
            event.preventDefault();
            console.log(city);
            setCity("");
            let newInfo = await getWeatherInfo();
            updateInfo(newInfo);
        } catch (err) {
            setError(true);
        }
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <TextField id="city" label="City Name" variant="outlined" value={city} onChange={handleChange} required />
                <br /><br />
                <Button variant="contained" type="submit">Search</Button>
                {error && <p style={{ color: 'red' }}>No such place exist in our API</p>}
            </form>
        </div>
    )
}

export default SearchBox;