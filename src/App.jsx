import { useEffect, useState } from "react";
import { fetchBreeds } from "./services/api";
import BreedCard from "./components/BreedCard";
import BreedTable from "./components/BreedTable";
import SearchBar from "./components/SearchBar";
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [breeds, setBreeds] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchBreeds().then(setBreeds);
  }, []);

  const filteredBreeds = breeds.filter(b =>
    b.attributes.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
     
      <div className="container mx-auto p-4">
        <h1 className="text-3xl font-bold mb-4 text-center">Dog Breed Explorer</h1>
        <SearchBar value={search} onChange={setSearch} />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {filteredBreeds.map(breed => (
            <BreedCard key={breed.id} breed={breed} />
          ))}
        </div>
        <BreedTable breeds={filteredBreeds} />
      </div>
    </>
  )
}

export default App
