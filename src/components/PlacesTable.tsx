type Place = {
  place_id: string;
  name: string;
  formatted_address?: string;
  formatted_phone_number?: string;
  user_ratings_total?: number;
};

interface Props {
  places: Place[];
}

export default function PlacesTable({ places }: Props) {
  if (!places || places.length === 0) {
    return <p className="text-gray-500">No hay resultados</p>;
  }

  return (
    <table className="w-full border-collapse border border-gray-300 mt-4">
      <thead>
        <tr className="bg-gray-100">
          <th className="border p-2">Nombre</th>
          <th className="border p-2">Dirección</th>
          <th className="border p-2">Teléfono</th>
          <th className="border p-2">Reviews</th>
        </tr>
      </thead>
      <tbody>
        {places.map((place) => (
          <tr key={place.place_id} className="hover:bg-gray-50">
            <td className="border p-2">{place.name}</td>
            <td className="border p-2">{place.formatted_address || "-"}</td>
            <td className="border p-2">
              {place.formatted_phone_number || "-"}
            </td>
            <td className="border p-2">{place.user_ratings_total || 0}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
