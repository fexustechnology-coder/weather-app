function WeatherCard({ weather }) {
  return (
    <div className="mt-8 backdrop-blur-xl bg-white/15 border border-white/20 rounded-3xl p-8 text-white shadow-2xl">

      <h2 className="text-4xl font-bold mb-4">
        {weather.name}
      </h2>

      <p className="text-6xl font-bold mb-5">
        {Math.round(weather.main.temp)}°C
      </p>

      <p>Weather: {weather.weather[0].main}</p>

      <p>Humidity: {weather.main.humidity}%</p>

      <p>Wind Speed: {weather.wind.speed} m/s</p>

    </div>
  );
}

export default WeatherCard;