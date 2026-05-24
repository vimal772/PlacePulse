import { useState, useEffect } from 'react';

import Places from './Places.jsx';
import ErrorPage from './Error.jsx';
import { sortPlacesByDistance } from '../loc.js'
import { fetchAvailablePlaces } from '../http.js';

export default function AvailablePlaces({ onSelectPlace }) {
  const [isFetching, setIsFetching] = useState(false);
  const [availablePlaces, setAvailablePlaces] = useState([]);
  const [fetchError, setFetchError] = useState(null);

  useEffect(() => {

    async function fetchPlaces() {
      setIsFetching(true);
      try {
        const places = await fetchAvailablePlaces();

        navigator.geolocation.getCurrentPosition((pos) => {
          const sortedPlaces = sortPlacesByDistance(places, pos.coords.latitude, pos.coords.longitude)
          setAvailablePlaces(sortedPlaces);
          setIsFetching(false);
        })
      } catch (error) {
        console.error('Error fetching places:', error);
        setFetchError({
          message: error.message || 'Could not fetch data Try again later.'
        })
        setIsFetching(false);
      }
    }
    fetchPlaces();
  }, []);


  if(fetchError) {
    return <ErrorPage title="An Error Occured" message={fetchError.message}/>
  }

  return (
    <Places
      title="Available Places"
      isLoading={isFetching}
      loadingText="Fetching data..."
      places={availablePlaces}
      fallbackText="No places available."
      onSelectPlace={onSelectPlace}
    />
  );
}
