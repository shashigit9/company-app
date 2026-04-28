export default function CompanyList({ companies }) {
  return (
    <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
      {companies.map((c) => (
        <div
          key={c.id}
          style={{
            border: "1px solid #ddd",
            padding: "10px",
            width: "200px",
            borderRadius: "10px"
          }}
        >
          <h3>{c.name}</h3>
          <p><strong>Location:</strong> {c.location}</p>
          <p><strong>Industry:</strong> {c.industry}</p>
        </div>
      ))}
    </div>
  );
}