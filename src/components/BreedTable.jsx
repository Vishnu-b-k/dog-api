import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDog, faCheck, faTimes } from "@fortawesome/free-solid-svg-icons";

export default function BreedTable({ breeds }) {
  return (
    <table className="min-w-full bg-white rounded-lg shadow-md">
      <thead>
        <tr>
          <th className="py-2 px-4">Breed <FontAwesomeIcon icon={faDog} /></th>
          <th className="py-2 px-4">Description</th>
          <th className="py-2 px-4">Lifespan</th>
          <th className="py-2 px-4">Weight (lbs)</th>
          <th className="py-2 px-4">Hypoallergenic</th>
        </tr>
      </thead>
      <tbody>
        {breeds.map(breed => {
          const { name, description, life, weight, hypoallergenic } = breed.attributes;
          return (
            <tr key={breed.id} className="border-t">
              <td className="py-2 px-4 font-bold">{name}</td>
              <td className="py-2 px-4">{description || "N/A"}</td>
              <td className="py-2 px-4">{life?.min} - {life?.max}</td>
              <td className="py-2 px-4">{weight?.imperial?.min} - {weight?.imperial?.max}</td>
              <td className="py-2 px-4">
                {hypoallergenic
                  ? <FontAwesomeIcon icon={faCheck} className="text-green-600" />
                  : <FontAwesomeIcon icon={faTimes} className="text-red-600" />}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}