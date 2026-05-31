import { useState, useEffect } from "react";

export function useFetch(fetchFn, initialValue) {
  const [isFetching, setIsFetching] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const [data, setData] = useState(initialValue);

  useEffect(() => {
    async function fetchfunction() {
      setIsFetching(true);
      try {
        const places = await fetchFn();
        setData(places);
        setIsFetching(false);
      } catch (error) {
        console.error("Error fetching places:", error);
        setErrorMsg({
          message: error.message || "Could not fetch data Try again later.",
        });
        setIsFetching(false);
      }
    }
    fetchfunction();
  }, [fetchFn]);

  return {
    isFetching,
    errorMsg,
    data,
    setData,
  }
}
