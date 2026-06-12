import { useState, useEffect, useCallback } from 'react';

const API_URL = 'https://v2.jokeapi.dev/joke/Any?lang=fr&blacklistFlags=nsfw,racist,sexist';

function JokeCard() {
  const [joke, setJoke] = useState(null);
  const [loading, setLoading] = useState(true);
  const [erreur, setErreur] = useState(null);

  const fetchJoke = useCallback(() => {
    setLoading(true);
    setErreur(null);
    setJoke(null);

    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error('Réponse réseau invalide');
        return res.json();
      })
      .then((data) => {
        setJoke(data);
        setLoading(false);
      })
      .catch((err) => {
        setErreur(err.message);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    fetchJoke();
  }, [fetchJoke]);

  const style = {
    card: {
      border: '1px solid #334155',
      borderRadius: 12,
      padding: 20,
      maxWidth: 300,
      background: '#1e293b',
      color: '#e2e8f0',
      fontFamily: 'system-ui, sans-serif',
    },
    title: { fontSize: 16, fontWeight: 700, marginBottom: 12, color: '#94a3b8' },
    text: { fontSize: 15, lineHeight: 1.6, marginBottom: 8 },
    delivery: { fontSize: 15, lineHeight: 1.6, fontWeight: 600, color: '#3b82f6', marginBottom: 8 },
    button: {
      marginTop: 16,
      padding: '8px 16px',
      borderRadius: 8,
      border: '1px solid #334155',
      background: '#0f172a',
      color: '#e2e8f0',
      cursor: 'pointer',
      fontSize: 14,
    },
  };

  return (
    <div style={style.card}>
      <p style={style.title}>Blague du moment</p>

      {loading && <p style={{ color: '#64748b' }}>Chargement...</p>}
      {erreur && <p style={{ color: '#f87171' }}>Erreur de chargement : {erreur}</p>}

      {joke && !loading && (
        <>
          {joke.type === 'single' ? (
            <p style={style.text}>{joke.joke}</p>
          ) : (
            <>
              <p style={style.text}>{joke.setup}</p>
              <p style={style.delivery}>{joke.delivery}</p>
            </>
          )}
        </>
      )}

      <button style={style.button} onClick={fetchJoke} disabled={loading}>
        {loading ? '...' : 'Nouvelle blague'}
      </button>
    </div>
  );
}

export default JokeCard;
