import weatherIcons from "../weatherIcons.js";
import { Cloud, Droplets, Wind } from "lucide-react";
import { motion } from "motion/react";

function HourRow({ title, hours, timezone }) {
  return (
    <div className="mt-4">
      <h3 className="text-sm font-medium text-gray-500 mb-2">{title}</h3>
      <div className="flex gap-3 overflow-x-auto pb-2">
        {hours.map((hour) => {
          const Icon = weatherIcons[hour.icon] || Cloud;
          return (
            <div
              key={hour.time.toISOString()}
              className="flex-none w-24 text-center bg-gray-50 rounded-lg p-3 space-y-1"
            >
              <p className="text-sm text-gray-500">
                {hour.time.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                  timeZone: timezone,
                })}
              </p>
              <Icon className="w-6 h-6 mx-auto my-2 text-blue-500" />
              <p className="font-semibold">{Math.round(hour.temp)}°</p>
              <p className="flex items-center justify-center gap-1 text-xs text-gray-500">
                <Droplets className="w-3 h-3" />
                {Math.round(hour.humidity)}%
              </p>
              <p className="flex items-center justify-center gap-1 text-xs text-gray-500">
                <Wind className="w-3 h-3" />
                {Math.round(hour.windspeed)} km/h
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function HourlyTimeline({ weather }) {
  const allHours = weather.days.flatMap((day) =>
    day.hours.map((hour) => ({
      ...hour,
      time: new Date(hour.datetimeEpoch * 1000),
    })),
  );

  const now = new Date();
  const currentHour = new Date(now);
  currentHour.setMinutes(0, 0, 0);
  const start = new Date(now.getTime() - 24 * 60 * 60 * 1000);
  const end = new Date(now.getTime() + 24 * 60 * 60 * 1000);
  const pastHours = allHours.filter(
    (h) => h.time >= start && h.time < currentHour,
  );
  const nextHours = allHours.filter(
    (h) => h.time > currentHour && h.time <= end,
  );
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="mt-6 bg-white rounded-lg shadow-md p-6"
    >
      <h2 className="text-lg font-semibold">48-Hour Timeline</h2>
      <HourRow
        title="Past 24 hours"
        hours={pastHours}
        timezone={weather.timezone}
      />
      <HourRow
        title="Next 24 hours"
        hours={nextHours}
        timezone={weather.timezone}
      />
    </motion.div>
  );
}

export default HourlyTimeline;
