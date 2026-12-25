import { useState, useEffect } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import Searchbar from "./components/Searchbar";
import Weathercard from "./components/Weathercard";
function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_KEY = "7ac0980c7ccb35021ded779467ee00a3";
  const searchWeather = async (searchCity = city) => {
    if (!searchCity.trim()) return;
    setLoading(true);
    setError("");
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${searchCity}&appid=${API_KEY}&units=metric`,
      );
      const data = await response.json();
      console.log(data);
      if (data.cod !== 200) {
        setError(data.message);
        setWeather(null);
        return;
      } else {
        setWeather(data);
      }
    } catch (error) {
      setError("Something went wrong!");
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div
      className="d-flex justify-content-center align-items-center min-vh-100"
      style={{
        background: "linear-gradient(135deg, hsl(110, 64%, 82%), hsl(118, 67%, 63%))",
      }}
    >
      <div
        className="card shadow-lg border-0 p-4"
        style={{ width: "380px", borderRadius: "20px" }}
      >
        <h2 className="text-center mb-4 fw-bold">🌤 Weather App</h2>

        <Searchbar
          city={city}
          setCity={setCity}
          searchWeather={searchWeather}
        />

        {loading && (
          <div className="text-center">
            <div className="spinner-border text-primary"></div>
          </div>
        )}

        {error && <div className="alert alert-danger">{error}</div>}

        <Weathercard weather={weather} />
      </div>
    </div>
  );
}

export default App;
