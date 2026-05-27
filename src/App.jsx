import { useRef, useState, useCallback, useEffect } from 'react';

import Places from './components/Places.jsx';
import Modal from './components/Modal.jsx';
import DeleteConfirmation from './components/DeleteConfirmation.jsx';
import logoImg from './assets/logo.png';
import AvailablePlaces from './components/AvailablePlaces.jsx';
import ErrorPage from './components/Error.jsx';

import { updatedUserPlaces, fetchUserPlaces } from './http.js';

function App() {
  const selectedPlace = useRef();

  const [userPlaces, setUserPlaces] = useState([]);
  const [ errorUserPlaces, setErrorUserPlaces ] = useState(null);
  const [ isFetchingUserPlaces, setIsFetchingUserPlaces ] = useState(false);
  const [ errorUpdatingPlaces, setErrorUpdatingPlaces ] = useState(null);

  const [modalIsOpen, setModalIsOpen] = useState(false);

  useEffect(() => {
    async function getUserPlaces() {
      setIsFetchingUserPlaces(true);
      try {
        const places =await fetchUserPlaces()
        setUserPlaces(places);
      }catch(error){
        console.error(error);
        setErrorUserPlaces({
          message: error.message || 'Failed to fetch user places. Please try again.'
        });
      }

      setIsFetchingUserPlaces(false);
    }
    getUserPlaces();
  }, []);

  function handleStartRemovePlace(place) {
    setModalIsOpen(true);
    selectedPlace.current = place;
  }

  function handleStopRemovePlace() {
    setModalIsOpen(false);
  }

  async function handleSelectPlace(selectedPlace) {
    setUserPlaces((prevPickedPlaces) => {
      if (!prevPickedPlaces) {
        prevPickedPlaces = [];
      }
      if (prevPickedPlaces.some((place) => place.id === selectedPlace.id)) {
        return prevPickedPlaces;
      }
      return [selectedPlace, ...prevPickedPlaces];
    });
    try {
      const data = await updatedUserPlaces([selectedPlace, ...userPlaces]);
    } catch (error) {
      setUserPlaces(userPlaces)
      setErrorUpdatingPlaces({
        message: error.message || 'Failed to updated selected places. Please try again. '
      });
    }
  }

  const handleRemovePlace = useCallback(async function handleRemovePlace() {
    setUserPlaces((prevPickedPlaces) =>
      prevPickedPlaces.filter((place) => place.id !== selectedPlace.current.id)
    );

    try{
    await updatedUserPlaces(
      userPlaces.filter((place) => place.id !== selectedPlace.current.id)
    )
  }catch(error){
    setUserPlaces(userPlaces);
    setErrorUpdatingPlaces({
      message: error.message || 'Failed to remove the selected place. Please try again.'
    });
  }

    setModalIsOpen(false);
  }, [userPlaces]);

  return (
    <>
      <Modal open={errorUpdatingPlaces} onClose={() => setErrorUpdatingPlaces(null)}>
        <ErrorPage 
          title="An Error Occurred"
          message={errorUpdatingPlaces?.message}
          onConfirm={() => setErrorUpdatingPlaces(null)}
         />
      </Modal>

      <Modal open={modalIsOpen} onClose={handleStopRemovePlace}>
        <DeleteConfirmation
          onCancel={handleStopRemovePlace}
          onConfirm={handleRemovePlace}
        />
      </Modal>

      <header>
        <img src={logoImg} alt="Stylized globe" />
        <h1>PlacePicker</h1>
        <p>
          Create your personal collection of places you would like to visit or
          you have visited.
        </p>
      </header>
      <main>
      {errorUserPlaces && <ErrorPage title="An Error Occurred"
          message={errorUserPlaces?.message}
          onConfirm={() => setErrorUserPlaces(null)} />}
      {!errorUserPlaces && (
        <Places
          title="I'd like to visit ..."
          fallbackText="Select the places you would like to visit below."
          places={userPlaces}
          isLoading={isFetchingUserPlaces}
          LoadingText="Loading your places..."
          onSelectPlace={handleStartRemovePlace}
        />
      )}

        <AvailablePlaces onSelectPlace={handleSelectPlace} />
      </main>
    </>
  );
}

export default App;
