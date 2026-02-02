function WeatherCard({ data }) {
  if (!data || !data.main || !data.weather) return null;

  const icon = data.weather[0].icon;
  const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;

  return (
    <div className="card">
      <h2>{data.name}</h2>
        <img src={iconUrl} alt="weather icon" />
      <p>🌡 Temp: {data.main.temp}°C</p>
      <p>💧 Humidity: {data.main.humidity}%</p>
      <p>🌬 Wind: {data.wind.speed} km/h</p>
      <p>{data.weather[0].description}</p>
    </div>
  );
}

export default WeatherCard;

