import axios from "axios";
import { useState, useEffect } from "react";

const apiKey = "b83689b84ae8e2fc4da9b24b7bb9f2b6";

function Home() {

    const [city, setCity] = useState("Kathmandu");
    const [weather, setWeather] = useState(null);
    const [unit, setUnit] = useState("metric");

    useEffect(() => {
        fetchWeather(city);
    }, [city, unit]);

    const fetchWeather = async (selectedCity) => {

        try {

            const response = await axios.get(
                `https://api.openweathermap.org/data/2.5/weather?q=${selectedCity}&appid=${apiKey}&units=${unit}`
            );

            setWeather(response.data);

        } catch (err) {

            console.error(err);

        }
    };

    const handleUnitChange = () => {

        setUnit(
            unit === "metric"
                ? "imperial"
                : "metric"
        );

    };

    const getWeatherIcon = (condition) => {

        if (condition === "Clear") return "☀";
        if (condition === "Clouds") return "☁";
        if (condition === "Rain") return "☂";
        if (condition === "Snow") return "❄";
        if (condition === "Mist") return "◌";

        return "☁";
    };

    return (

        <div className="home">

            {weather && (
                <div
                    className={`weather-background ${weather.weather[0].main.toLowerCase()}`}
                >
                    <div className="weather-decoration"></div>
                    <div className="weather-decoration second"></div>
                </div>
            )}

            <div className="home-content">

                <p className="small-text">
                    Weather made simple
                </p>

                <h1>
                    How's the weather today?
                </h1>

                <p className="subtitle">
                    Check the current weather in your favourite city.
                </p>

                <div className="controls">

                    <select
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                    >

                        <option value="Kathmandu">Kathmandu</option>
                        <option value="Pokhara">Pokhara</option>
                        <option value="Vienna">Vienna</option>
                        <option value="London">London</option>
                        <option value="Rome">Rome</option>

                    </select>

                    <button onClick={handleUnitChange}>
                        {unit === "metric"
                            ? "Switch to Fahrenheit °F"
                            : "Switch to Celsius °C"}
                    </button>

                </div>

                {weather && (

                    <div className="weather-card">

                        <p className="location">
                            {weather.name}
                        </p>

                        <div className="weather-icon">
                            {getWeatherIcon(
                                weather.weather[0].main
                            )}
                        </div>

                        <div className="temperature">
                            {Math.round(weather.main.temp)}
                            {unit === "metric" ? "°C" : "°F"}
                        </div>

                        <p className="condition">
                            {weather.weather[0].description}
                        </p>

                        <div className="weather-details">

                            <div>
                                <span>Humidity</span>
                                <strong>
                                    {weather.main.humidity}%
                                </strong>
                            </div>

                            <div>
                                <span>Wind</span>
                                <strong>
                                    {weather.wind.speed}
                                    {unit === "metric"
                                        ? " m/s"
                                        : " mph"}
                                </strong>
                            </div>

                            <div>
                                <span>Feels Like</span>
                                <strong>
                                    {Math.round(
                                        weather.main.feels_like
                                    )}
                                    {unit === "metric"
                                        ? "°C"
                                        : "°F"}
                                </strong>
                            </div>

                        </div>

                    </div>

                )}

                <p className="footer-text">
                    A little forecast for your day.
                </p>

            </div>

        </div>
    );
}

export default Home;