import { useState } from "react";
import { fetchPlaces } from "../api/places";

export function usePlaces() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  async function search(query: string, city: string) {
    setLoading(true);
    try {
      const res = await fetchPlaces(query, city);

      const filtered = (res.results || []).filter((place: any) =>
        place.formatted_phone_number?.startsWith("3") &&
        !place.website &&
        (place.user_ratings_total || 0) > 5
      );

      setData(filtered);
    } finally {
      setLoading(false);
    }
  }

  return { data, loading, search };
}
