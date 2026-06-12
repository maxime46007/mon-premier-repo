import { useState, useEffect } from "react";
import MeteoCard from "./MeteoCard";
import JokeCard from "./JokeCard";

const CITIES = ["Paris", "Lyon", "Marseille", "Bordeaux", "Lille"];

function fakeFetchWeather(city) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        city,
        temp: Math.round(10 + Math.random() * 20),
        condition: ["Ensoleillé ☀️", "Nuageux ⛅", "Pluvieux 🌧️", "Orageux ⛈️"][
          Math.floor(Math.random() * 4)
        ],
        humidity: Math.round(40 + Math.random() * 50),
        wind: Math.round(5 + Math.random() * 30),
      });
    }, 800);
  });
}

export default function App() {
  const [selectedCity, setSelectedCity] = useState("Robion");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    setLoading(true);
    setWeather(null);

    fakeFetchWeather(selectedCity).then((data) => {
      setWeather(data);
      setLoading(false);

      setHistory((prev) => {
        const last = prev[prev.length - 1];
        if (last?.city === data.city) return prev;
        return [...prev, { ...data, time: new Date().toLocaleTimeString() }];
      });
    });
  }, [selectedCity]);

  useEffect(() => {
    document.body.style.background = darkMode ? "#0f172a" : "#f1f5f9";
  }, [darkMode]);

  const bg = darkMode ? "#0f172a" : "#f1f5f9";
  const card = darkMode ? "#1e293b" : "#ffffff";
  const text = darkMode ? "#e2e8f0" : "#1e293b";
  const muted = darkMode ? "#64748b" : "#94a3b8";
  const border = darkMode ? "#334155" : "#e2e8f0";

  return (
    <div style={{ minHeight: "100vh", background: bg, color: text, fontFamily: "system-ui, sans-serif", padding: "40px 20px", transition: "background 0.3s" }}>
      <div style={{ maxWidth: "500px", margin: "0 auto" }}>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "32px" }}>
          <h1 style={{ fontSize: "24px", fontWeight: 700 }}>🌍 Météo France</h1>
          <button
            onClick={() => setDarkMode(prev => !prev)}
            style={{ background: card, border: `1px solid ${border}`, color: text, padding: "8px 16px", borderRadius: "8px", cursor: "pointer", fontSize: "14px" }}
          >
            {darkMode ? "☀️ Clair" : "🌙 Sombre"}
          </button>
        </div>

        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "24px" }}>
          {CITIES.map((city) => (
            <button
              key={city}
              onClick={() => setSelectedCity(city)}
              style={{
                padding: "8px 16px", borderRadius: "20px", border: `1px solid ${border}`,
                cursor: "pointer", fontSize: "14px", transition: "all 0.2s",
                background: selectedCity === city ? "#3b82f6" : card,
                color: selectedCity === city ? "white" : text,
                fontWeight: selectedCity === city ? 600 : 400,
              }}
            >
              {city}
            </button>
          ))}
        </div>

        <div style={{ background: card, border: `1px solid ${border}`, borderRadius: "16px", padding: "28px", marginBottom: "24px", minHeight: "160px", display: "flex", alignItems: "center", justifyContent: "center" }}>
          {loading && (
            <div style={{ textAlign: "center", color: muted }}>
              <div style={{ fontSize: "32px", marginBottom: "8px" }}>⏳</div>
              <p>Chargement...</p>
            </div>
          )}
          {weather && !loading && (
            <div style={{ width: "100%" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <h2 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "4px" }}>{weather.city}</h2>
                  <p style={{ color: muted, fontSize: "14px" }}>{weather.condition}</p>
                </div>
                <div style={{ fontSize: "52px", fontWeight: 700, color: "#3b82f6" }}>
                  {weather.temp}°
                </div>
              </div>
              <div style={{ display: "flex", gap: "20px", marginTop: "20px", paddingTop: "20px", borderTop: `1px solid ${border}` }}>
                <div>
                  <p style={{ fontSize: "12px", color: muted }}>Humidité</p>
                  <p style={{ fontWeight: 600 }}>{weather.humidity}%</p>
                </div>
                <div>
                  <p style={{ fontSize: "12px", color: muted }}>Vent</p>
                  <p style={{ fontWeight: 600 }}>{weather.wind} km/h</p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div style={{ marginBottom: "24px" }}>
          <MeteoCard />
        </div>

        <div style={{ marginBottom: "24px" }}>
          <JokeCard />
        </div>

        {history.length > 0 && (
          <div>
            <h3 style={{ fontSize: "13px", color: muted, textTransform: "uppercase", letterSpacing: "1px", marginBottom: "12px" }}>
              Historique de la session
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {[...history].reverse().map((entry, i) => (
                <div key={i} style={{ background: card, border: `1px solid ${border}`, borderRadius: "10px", padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontWeight: 500 }}>{entry.city}</span>
                  <span style={{ color: "#3b82f6", fontWeight: 700 }}>{entry.temp}°</span>
                  <span style={{ fontSize: "12px", color: muted }}>{entry.time}</span>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}