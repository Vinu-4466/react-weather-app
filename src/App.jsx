import "./App.css";
import { useState } from "react";
import Search from "./components/Search";
import WeatherCard from "./components/WeatherCard";
import Loader from "./components/Loader";
import Error from "./components/Error";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  

  const fetchWeather = async () => {
    if (!city) {
      setError("Please enter a city name");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${import.meta.env.VITE_API_KEY}&units=metric`
      );

      if (!res.ok) {
        throw new Error("City not found");
      }

      const data = await res.json();
      setWeather(data);
    } catch (err) {
      setError(err.message);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <h1>🌦️ Weather App</h1>

      <Search city={city} setCity={setCity} onSearch={fetchWeather} />

      {loading && <Loader />}
      {error && <Error message={error} />}
      {weather && <WeatherCard data={weather} />}
    </div>
  );
}

export default App;
