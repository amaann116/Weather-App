import { useState } from 'react'
import SearchBox from './SearchBox'
import InfoBox from './InfoBox'

const WeatherApp = () => {
  const [weatherInfo, setWeatherInfo] = useState({
    city: "Pilibhit",
    country: "IN",
    temp: "31",
    temp_min: "22",
    temp_max: "36",
    humidity: "63",
    feels_like: "32.84",
    weather: "Clear Sky",
  });

  let updateInfo = (newInfo) => {
    setWeatherInfo(newInfo);
  }

  return (
    <div>
      <h2>Weather App</h2>
      <SearchBox updateInfo={updateInfo} />
      <br />
      <InfoBox info={weatherInfo} />
    </div>
  )
}

export default WeatherApp;