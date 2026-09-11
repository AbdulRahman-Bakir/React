import Header from "./components/Header";
import CurrentWeather from "./components/CurrentWeather";
import HourlyTimeline from "./components/HourlyTimeline";
import { useState, useEffect } from "react";
import WeatherDetails from "./components/WeatherDetails";

const DEFAULT_LOCATION = { name: "Tripoli", query: "Tripoli, Lebanon" };

const toISODate = (d) => d.toISOString().split("T")[0];


function App() {
  const [selectedLocation, setSelectedLocation] = useState(() =>
    navigator.geolocation ? null : DEFAULT_LOCATION,
  );
  const [weather, setWeather] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const [lastUpdated, setLastUpdated] = useState(null);

  useEffect(() => {
    if (!navigator.geolocation) return;

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude} = position.coords;
        setSelectedLocation({ name: "My Location", query: `${latitude},${longitude}`});
      },
      () => setSelectedLocation(DEFAULT_LOCATION),
    )
  }, [])

  useEffect(() => {
    if (!selectedLocation) return;

    const controller = new AbortController();

    const fetchWeather = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const apiKey = import.meta.env.VITE_VISUAL_CROSSING_API_KEY;
        const now = new Date();
        const yesterday = new Date(now);
        yesterday.setDate(now.getDate() - 1);
        const tomorrow = new Date(now);
        tomorrow.setDate(now.getDate() + 1);
        const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${encodeURIComponent(
          selectedLocation.query,
        )}/${toISODate(yesterday)}/${toISODate(tomorrow)}?unitGroup=metric&include=current,hours&contentType=json&key=${apiKey}`;

        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) {
          throw new Error("Failed to fetch weather data.");
        }

        const data = await response.json();
        setWeather(data);
        setLastUpdated(new Date());
        setIsLoading(false);
      } catch (err) {
        if (err.name === "AbortError") {
          return;
        }
        console.error(err);
        setError("Failed to fetch weather data.");
        setIsLoading(false);
        setWeather(null);
      }
    };
    fetchWeather();

    return () => {
      controller.abort();
    };
  }, [selectedLocation, refreshKey]);

  const handleRefresh = () => setRefreshKey((k) => k + 1);

  return (
    <main className="min-h-screen bg-gray-100">
      <div className="w-full max-w-5xl mx-auto py-7 px-3 sm:px-5 lg:px-7">
        <Header onLocationSelect={setSelectedLocation} onRefresh={handleRefresh} />
        {lastUpdated && (
          <p className="mt-3 text-sm text-gray-500">
            Last refresh {lastUpdated.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit"})}
          </p>
        )}

        {!selectedLocation && (
          <p className="mt-6 text-gray-500">Detecting your location…</p>
        )}
        {isLoading && <p className="mt-6 text-gray-500">Loading Weather...</p>}
        {error && <p className="mt-6 text-red-500">{error}</p>}
        {!isLoading && !error && weather && (
          <>
            <CurrentWeather
              weather={weather}
              locationName={selectedLocation.name}
            />
            <HourlyTimeline weather={weather} />
            <WeatherDetails weather={weather} />
          </>
        )}

      </div>
    </main>
  );
}

export default App;
