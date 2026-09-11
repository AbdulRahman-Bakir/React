import weatherIcons from "../weatherIcons.js";
import { Cloud, MapPin } from "lucide-react";
import { motion } from "motion/react";

function CurrentWeather({ weather, locationName }) {
  const current = weather.currentConditions;
  const Icon = weatherIcons[current.icon] || Cloud;

  const date = new Date(current.datetimeEpoch * 1000);
  const formattedDate = date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    timeZone: weather.timezone,
  });

  const stats = [
    { label: "Wind speed", value: `${Math.round(current.windspeed)} km/h` },
    {
      label: "Chance of rain",
      value: `${Math.round(current.precipprob)}%`,
    },
    { label: "Humidity", value: `${Math.round(current.humidity)}%` },
  ];

  const isCoords = /^-?\d/.test(weather.resolvedAddress);
  const displayName = isCoords ? locationName : weather.resolvedAddress;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mt-6 bg-linear-to-br from-blue-400 to-blue-300 text-white rounded-lg shadow-md p-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <MapPin className="w-6 h-6 inline-block mr-2" />
          <span className="text-lg font-semibold">{displayName}</span>
        </div>
        <p className="mt-1 sm:mt-0">{formattedDate}</p>
      </div>

      <div className="flex items-center gap-4 sm:gap-6 mt-6 flex-wrap">
        <p className="text-5xl sm:text-6xl font-bold">
          {Math.round(current.temp)}°
        </p>

        <Icon className="w-11 h-11 animate-float" />

        <div>
          <p className="text-xl">{current.conditions}</p>
          <p className="text-blue-100 mt-1">
            Feels like {Math.round(current.feelslike)}°
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white/15 rounded-lg p-3">
            <p className="text-blue-100 text-sm">{stat.label}</p>
            <p className="text-lg font-semibold">{stat.value}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default CurrentWeather;
