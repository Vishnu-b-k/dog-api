import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDog, faInfoCircle, faWeight, faHeartbeat } from "@fortawesome/free-solid-svg-icons";

export default function BreedCard({ breed }) {
  const {
    name,
    description,
    life,
    weight,
    hypoallergenic,
  } = breed.attributes;

  return (
    <div className="bg-white shadow-md rounded-lg p-4 m-2 flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <FontAwesomeIcon icon={faDog} className="text-blue-500" />
        <h2 className="text-xl font-bold">{name}</h2>
      </div>
      <p className="text-gray-700"><FontAwesomeIcon icon={faInfoCircle} className="mr-2" />{description || "No description available."}</p>
      <div className="flex gap-4 text-sm">
        <span><FontAwesomeIcon icon={faHeartbeat} className="mr-1" /> Lifespan: {life?.min} - {life?.max} yrs</span>
        <span><FontAwesomeIcon icon={faWeight} className="mr-1" /> Weight: {weight?.imperial?.min} - {weight?.imperial?.max} lbs</span>
      </div>
      <div>
        Hypoallergenic: <span className={hypoallergenic ? "text-green-600 font-semibold" : "text-red-600 font-semibold"}>
          {hypoallergenic ? "Yes" : "No"}
        </span>
      </div>
    </div>
  );
}