import { useState } from "react";
import { usePlaces } from "../hooks/usePlaces";
import PlacesTable from "../components/PlacesTable";
import Loader from "../components/Loader"

export default function Home() {
  const [query, setQuery] = useState("odontología");
  const [city, setCity] = useState("Medellín");
  const { data, loading, search } = usePlaces();

  const handleSearch = () => {
    if (query && city) {
      search(query, city);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">🔍 Buscar Negocios</h1>

      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ej: odontología, veterinaria"
          className="border p-2 flex-1 rounded"
        />
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Ej: Medellín, Villavicencio"
          className="border p-2 flex-1 rounded"
        />
        <button
          onClick={handleSearch}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Buscar
        </button>
      </div>

      {loading ? <Loader /> : <PlacesTable places={data} />}
    </div>
  );
}
