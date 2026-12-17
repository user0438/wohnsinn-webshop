import { useEffect, useState } from 'react';
import AccessoryItem from './AccessoryItem';
// Heißt hier ErrorMessage, damit new Error(...) weiterhin den JavaScript-Fehler erzeugt.
import ErrorMessage from './Error.jsx';

function Accessories() {
  const [loadedAccessories, setLoadedAccessories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadAccessories() {
      setIsLoading(true);
      setError('');

      try {
        const response = await fetch('http://localhost:3000/accessories', {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Produkte konnten nicht geladen werden (HTTP ${response.status}).`);
        }

        const data = await response.json();
        setLoadedAccessories(data);
      } catch (requestError) {
        if (requestError.name !== 'AbortError') {
          setError(requestError.message || 'Unbekannter Fehler beim Laden.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadAccessories();

    return () => controller.abort();
  }, []);

  if (isLoading) {
    return <p className="center">Produkte werden geladen ...</p>;
  }

  if (error) {
    return (
      <ErrorMessage title="Produkte konnten nicht geladen werden" message={error} />
    );
  }

  if (loadedAccessories.length === 0) {
    return <p className="center">Aktuell sind keine Produkte verfügbar.</p>;
  }

  return (
    <ul id="accessories">
      {loadedAccessories.map((accessory) => (
        <AccessoryItem key={accessory.id} accessory={accessory} />
      ))}
    </ul>
  );
}

export default Accessories;
