import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion"; // animation

function Weather() {
  const [city, setcity] = useState("");
  const [weather, setweather] = useState("");
  const [temp, settemp] = useState("");
  const [desc, setdesc] = useState("");

  function handleCity(evt) {
    setcity(evt.target.value);
  }

  function getWeather() {
    var weatherData = axios(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=163746487fb48f96d223a8d38168c730&units=metric`
    );

    weatherData.then(function (success) {
      setweather(success.data.weather[0].main);
      setdesc(success.data.weather[0].description);
      settemp(success.data.main.temp);
      setcity(""); 
    });
  }

  // Weather symbol logic
  function getWeatherIcon() {
    if (weather.toLowerCase().includes("cloud")) {
      return "☁️";
    } else if (weather.toLowerCase().includes("rain")) {
      return "🌧️";
    } else if (weather.toLowerCase().includes("clear")) {
      return "☀️";
    } else {
      return "🌍";
    }
  }

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-b from-blue-300 to-blue-500 text-center p-5">
      <motion.h1
        className="text-3xl sm:text-4xl font-bold text-white mb-2"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Weather Report
      </motion.h1>
      <p className="text-white text-lg sm:text-xl mb-5">
        I can give you a live weather report 🌤️
      </p>

      <div className="flex gap-3 mb-6">
        <input
          onChange={handleCity}
          value={city}
          type="text"
          placeholder="Enter Your City Name"
          className="px-4 py-2 rounded-xl outline-none shadow-md w-60 sm:w-80"
        />
        <button
          onClick={getWeather}
          className="bg-white px-4 py-2 rounded-xl font-semibold shadow hover:bg-yellow-300 transition"
        >
          Get Report
        </button>
      </div>

      {weather && (
        <motion.div
          className="bg-white/30 backdrop-blur-md rounded-2xl p-6 shadow-xl text-white"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className="text-6xl sm:text-7xl animate-bounce mb-4">
            {getWeatherIcon()}
          </div>
          <h2 className="text-xl sm:text-2xl font-bold">
            Weather: {weather}
          </h2>
          <p className="text-lg sm:text-xl">Temperature: {temp} °C</p>
          <p className="capitalize text-md sm:text-lg">Description: {desc}</p>
        </motion.div>
      )}
    </div>
  );
}

export default Weather;
