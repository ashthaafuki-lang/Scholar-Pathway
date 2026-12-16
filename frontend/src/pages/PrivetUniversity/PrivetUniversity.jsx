import React from "react";

function PrivateUniversities() {
  const universities = [
    {
      id: 1,
      name: "University A",
      description: "Explore courses and apply for admission.",
    },
    {
      id: 2,
      name: "University B",
      description: "Discover higher education opportunities.",
    },
  ];

  return (
    <div style={{ padding: "30px" }}>
      <h1>Private Universities</h1>

      <p>Select a university to view its application details.</p>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {universities.map((university) => (
          <div
            key={university.id}
            style={{
              border: "1px solid #ddd",
              padding: "20px",
              borderRadius: "10px",
              width: "250px",
            }}
          >
            <h2>{university.name}</h2>

            <p>{university.description}</p>

            <button
              onClick={() =>
                alert(`You selected ${university.name}`)
              }
            >
              View University
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PrivateUniversities;