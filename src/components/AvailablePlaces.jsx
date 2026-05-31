import Places from './Places.jsx';
import ErrorPage from './Error.jsx';
import { sortPlacesByDistance } from '../loc.js'
import { fetchAvailablePlaces } from '../http.js';

import { useFetch } from '../hooks/useFetch.js';

async function sortedAvailblePlaces() {
  const places = await fetchAvailablePlaces();
  return new Promise((resolve) => {
    navigator.geolocation.getCurrentPosition((postion) => {
      resolve(sortPlacesByDistance(places, postion.coords.latitude, postion.coords.longitude))
    })
  })
}

export default function AvailablePlaces({ onSelectPlace }) {

  const {
    isFetching: isFetching,
    errorMsg: fetchError,
    data: availablePlaces,
    setData: setAvailablePlaces
  } = useFetch(sortedAvailblePlaces, [])

  if (fetchError) {
    return <ErrorPage title="An Error Occured" message={fetchError.message} />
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
