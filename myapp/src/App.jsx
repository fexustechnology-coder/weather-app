import { useState } from "react";
import axios from "axios";
import WeatherCard from "./components/WeatherCard";

function App() {

  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  const API_KEY = "3b99429dff893816861d447a1452a8be";

  async function getWeather() {

    if (!city) return;

    try {

      setLoading(true);

      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      setWeather(response.data);

    } catch {

      alert("City not found");

    } finally {

      setLoading(false);

    }
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center">

      {/* Background Video */}

      <video
        autoPlay
        muted
        loop
        className="absolute w-full h-full object-cover"
      >
        <source src="/background.mp4" type="video/mp4" />
      </video>

      {/* Dark Overlay */}

      <div className="absolute inset-0 bg-black/40"></div>

      {/* Main Container */}

      <div
        className="relative z-10 w-[90%] md:w-[550px]
        backdrop-blur-xl bg-white/10 border border-white/20
        rounded-3xl p-8 shadow-2xl"
      >

        <h1 className="text-center text-white text-4xl font-bold mb-8">
          Weather App
        </h1>

        <input
          type="text"
          placeholder="Enter City Name..."
          className="w-full p-4 rounded-2xl bg-white/20 text-white
          outline-none placeholder:text-gray-200"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <button
          onClick={getWeather}
          className="mt-5 w-full bg-cyan-500 hover:bg-cyan-600
          transition-all duration-500 p-4 rounded-2xl text-white font-bold"
        >
          Search Weather
        </button>

        {loading && (
          <p className="text-center text-white mt-5">
            Loading...
          </p>
        )}

        {weather && (
          <div className="animate-pulse">
            <WeatherCard weather={weather} />
          </div>
        )}

      </div>

    </div>
  );
}

export default App;