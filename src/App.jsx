import { useEffect, useState } from "react";
import companiesData from "./data/companies.json";
import CompanyList from "./components/CompanyList";
import Filters from "./components/Filters";

function App() {
  const [companies, setCompanies] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setTimeout(() => {
      try {
        setCompanies(companiesData);
        setFiltered(companiesData);
        setLoading(false);
      } catch (err) {
        setError("Error loading data");
        setLoading(false);
      }
    }, 1000);
  }, []);

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>{error}</h2>;

  return (
    <div>
      <h1>Company Directory</h1>
      <Filters companies={companies} setFiltered={setFiltered} />
      <CompanyList companies={filtered} />
    </div>
  );
}

export default App;