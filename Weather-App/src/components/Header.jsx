import { CloudSun, LocateFixed, RefreshCw } from "lucide-react";
import { useState, useEffect, useRef } from "react";

function Header({ onLocationSelect, onRefresh }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const isSearchDisabled = searchTerm.trim() === "";
  const isSelectingLocation = useRef(false);
  const containerRef = useRef(null);

  const handleSearchChange = (e) => {
    const value = e.target.value;

    setSearchTerm(value);

    if (value.trim().length < 2) {
      setSuggestions([]);
    }
  };

  const handleLocationSelect = (location) => {
    isSelectingLocation.current = true;
    onLocationSelect({
      name: location.name,
      query: `${location.latitude},${location.longitude}`,
    });
    setSearchTerm(location.name);
    setSuggestions([]);
  };

  const handleSearchSubmit = () => {
    if (isSearchDisabled) {
      return;
    }

    onLocationSelect({ name: searchTerm, query: searchTerm });
    setSuggestions([]);
  };

  const handleUseMyLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        onLocationSelect({
          name: "My Location",
          query: `${position.coords.latitude},${position.coords.longitude}`,
        });
        setSearchTerm("");
        setSuggestions([]);
        setError(null);
      },
      (err) => {
        console.error(err);
        if (err.code === err.PERMISSION_DENIED) {
          setError("Permission denied. Please allow location access.");
        } else {
          setError("Failed to retrieve your location.");
        }
      },
    );
  };

  useEffect(() => {
    if (isSelectingLocation.current) {
      isSelectingLocation.current = false;
      return;
    }

    if (searchTerm.trim().length < 2) {
      return;
    }

    const controller = new AbortController();

    const timer = setTimeout(async () => {
      try {
        setIsLoading(true);
        setError(null);
        const response = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(searchTerm)}&count=5&language=en&format=json`,
          { signal: controller.signal },
        );
        if (!response.ok) {
          throw new Error("Bad response from the location service");
        }
        const data = await response.json();

        setSuggestions(data.results || []);
        setIsLoading(false);
      } catch (err) {
        if (err.name === "AbortError") {
          return;
        }
        console.error(err);
        setError("Failed to fetch location suggestions.");
        setSuggestions([]);
        setIsLoading(false);
      }
    }, 500);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [searchTerm]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setSuggestions([]);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="flex flex-col" ref={containerRef}>
      <h1 className="flex items-center gap-2 text-2xl sm:text-3xl font-bold">
        <CloudSun className="text-blue-400 w-8 h-8" /> Weather Outlook
      </h1>
      <p className="text-gray-500 mt-3">
        Search any location for current conditions and a 48-hour timeline.
      </p>
      <div className="flex items-stretch gap-3 mt-4 flex-col sm:flex-row">
        <div className="relative flex-1">
          <input
            type="text"
            value={searchTerm}
            onChange={handleSearchChange}
            placeholder="Enter city name..."
            className="w-full bg-white border border-gray-300 rounded-xl p-3 px-6 focus:outline-blue-400"
          />

          {(suggestions.length > 0 || isLoading || error) && (
            <div className="absolute top-full left-0 right-0 z-10 mt-1 bg-white border border-gray-300 rounded-xl shadow-lg overflow-hidden">
              {isLoading && (
                <p className="px-4 py-3 text-gray-500">Loading...</p>
              )}
              {error && <p className="px-4 py-3 text-red-600">{error}</p>}
              {!isLoading &&
                !error &&
                suggestions.map((location) => (
                  <button
                    key={location.id}
                    className="w-full text-left px-4 py-3 hover:bg-gray-100"
                    onClick={() => handleLocationSelect(location)}
                  >
                    {location.name}, {location.country}
                  </button>
                ))}
            </div>
          )}
        </div>
        <button
          disabled={isSearchDisabled}
          onClick={handleSearchSubmit}
          className={`font-semibold p-3 rounded-xl px-6 transition ${
            isSearchDisabled
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : "bg-blue-300 text-white hover:bg-blue-400 cursor-pointer"
          }`}
        >
          Search
        </button>
        <button
          onClick={handleUseMyLocation}
          className="flex items-center justify-center bg-gray-200 p-3 px-6 rounded-xl cursor-pointer hover:bg-gray-300 transition"
        >
          <LocateFixed className="mr-2" />
          My Location
        </button>
        <button 
        onClick={onRefresh}
        className="bg-gray-50 flex items-center justify-center p-4 border border-gray-300 rounded-xl cursor-pointer hover:bg-gray-100 text-center">
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export default Header;
