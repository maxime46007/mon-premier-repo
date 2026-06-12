import { useState, useEffect } from 'react';

const API_URL =
  'https://api.open-meteo.com/v1/forecast?latitude=48.85&longitude=2.35&current=temperature_2m,wind_speed_10m,weather_code';

function MeteoCard() {
  const [meteo, setMeteo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [erreur, setErreur] = useState(null);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error('Réponse réseau invalide');
        return res.json();
      })
      .then((data) => {
        setMeteo(data.current);
        setLoading(false);
      })
      .catch((err) => {
        setErreur(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Chargement...</p>;
  if (erreur) return <p>Erreur de chargement : {erreur}</p>;

  return (
    <div style={{ border: '1px solid #ccc', borderRadius: 8, padding: 16, maxWidth: 300 }}>
      <h2>Météo à Paris</h2>
      <p>Température : {meteo.temperature_2m} °C</p>
      <p>Vent : {meteo.wind_speed_10m} km/h</p>
    </div>
  );
}

export default MeteoCard;
