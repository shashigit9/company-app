import { useState } from "react";

export default function Filters({ companies, setFiltered }) {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");

  const handleFilter = () => {
    let result = companies;

    if (search) {
      result = result.filter((c) =>
        c.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (location) {
      result = result.filter((c) => c.location === location);
    }

    setFiltered(result);
  };

  const locations = [...new Set(companies.map((c) => c.location))];

  return (
    <div>
      <input
        placeholder="Search company..."
        onChange={(e) => setSearch(e.target.value)}
      />

      <select onChange={(e) => setLocation(e.target.value)}>
        <option value="">All Locations</option>
        {locations.map((loc, i) => (
          <option key={i} value={loc}>
            {loc}
          </option>
        ))}
      </select>

      <button onClick={handleFilter}>Filter</button>
    </div>
  );
}