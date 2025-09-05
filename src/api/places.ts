export async function fetchPlaces(query: string, city: string) {
  const resp = await fetch(
    `${import.meta.env.VITE_API_URL}/api/places?query=${query}&city=${city}`
  );
  if (!resp.ok) throw new Error("Error fetching places");
  return resp.json();
}
