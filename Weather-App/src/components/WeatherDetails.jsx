import { motion } from "motion/react";

function uvLabel(uv) {
  if (uv <= 2) return "Low";
  if (uv <= 5) return "Moderate";
  if (uv <= 7) return "High";
  if (uv <= 10) return "Very high";
  return "Extreme";
}

function WeatherDetails({ weather }) {
  const current = weather.currentConditions;

  const details = [
    {
      label: "Feels like",
      value: `${Math.round(current.feelslike)}°`,
      sub: "Apparent temp",
    },
    {
      label: "Wind speed",
      value: `${Math.round(current.windspeed)} km/h`,
      sub: "Current",
    },
    {
      label: "Rain chance",
      value: `${Math.round(current.precipprob)}%`,
      sub: "Current",
    },
    {
      label: "Humidity",
      value: `${Math.round(current.humidity)}%`,
      sub: "Relative",
    },
    {
      label: "Visibility",
      value: `${current.visibility} km`,
      sub: "Ground level",
    },
    {
      label: "UV index",
      value: current.uvindex,
      sub: uvLabel(current.uvindex),
    },
    { label: "Sunrise", value: current.sunrise.slice(0, 5), sub: "Today" },
    { label: "Sunset", value: current.sunset.slice(0, 5), sub: "Today" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="mt-6 bg-white rounded-lg shadow-md p-6"
    >
      <h2 className="text-lg font-semibold">Weather Details</h2>

      <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
        {details.map((d) => (
          <div key={d.label} className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-500 ">{d.label}</p>
            <p className="text-2xl font-semibold mt-1">{d.value}</p>
            <p className="text-xs text-gray-400 mt-1">{d.sub}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default WeatherDetails;
