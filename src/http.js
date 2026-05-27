export async function fetchAvailablePlaces() {
  const response = await fetch("http://localhost:3000/places");
  const data = await response.json();

  if (!response.ok) {
    throw new Error("Fetching places Error");
  }

  return data.places;
}

export async function updatedUserPlaces(places) {
    const response = await fetch("http://localhost:3000/user-places", {
        method: 'PUT',
        body: JSON.stringify({ places }),
        headers: {
            'Content-Type': 'application/json',
        }
    })

    if(!response.ok) {
        throw new Error("Updating user places failed");
    }

    return response.message;
}

export async function fetchUserPlaces() {
    const response = await fetch("http://localhost:3000/user-places");
    const data = await response.json();
    
    if(!response.ok) {
        throw new Error("Fetching user places failed");
    }

    return data.places;
}