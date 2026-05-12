import { useState } from "react";

type Group = {
  title: string;
  city: string;
  category: string;
  sublocalities: string[];
};

export const ViewGroup = () => {
  const [groups, setGroups] = useState<Group[]>([
    {
      title: "Nearby Ganeshguri",
      city: "Guwahati",
      category: "Maid",
      sublocalities: ["Ganeshguri", "Dispur", "Zoo Road"],
    },
    {
      title: "Beltola Area Helpers",
      city: "Guwahati",
      category: "Carpenter",
      sublocalities: ["Beltola", "Six Mile", "Hatigaon"],
    },
  ]);

  const handleDelete = (index: number) => {
    setGroups((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div style={{ padding: 20, maxWidth: 500 }}>
      <h1 style={{ marginBottom: 16 }}>View Groups</h1>

      {groups.length === 0 ? (
        <div>No groups found</div>
      ) : (
        groups.map((g, i) => (
          <div
            key={i}
            style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "12px",
              marginBottom: "12px",
              position: "relative",
            }}
          >
            {/* Delete button */}
            <button
              onClick={() => handleDelete(i)}
              style={{
                position: "absolute",
                top: 8,
                right: 8,
                border: "none",
                background: "transparent",
                cursor: "pointer",
                fontSize: "14px",
              }}
            >
              ✕
            </button>

            {/* Title */}
            <div style={{ fontWeight: 600, marginBottom: 6 }}>
              {g.title}
            </div>

            {/* Meta */}
            <div style={{ fontSize: 13, marginBottom: 6 }}>
              <strong>City:</strong> {g.city} |{" "}
              <strong>Category:</strong> {g.category}
            </div>

            {/* Sublocalities */}
            <ul style={{ margin: "6px 0 0 16px", padding: 0 }}>
              {g.sublocalities.map((s, idx) => (
                <li key={idx}>{s}</li>
              ))}
            </ul>
          </div>
        ))
      )}
    </div>
  );
};