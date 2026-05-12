import { useState } from "react";

type SubLocalityMap = Record<string, string[]>;

export const SubLocality = () => {
  const [cities] = useState<string[]>([
    "Guwahati",
    "Shillong",
    "Imphal",
    "Aizawl",
  ]);

  const [selectedCity, setSelectedCity] = useState<string>("");
  const [input, setInput] = useState<string>("");

  const [subLocalities, setSubLocalities] = useState<SubLocalityMap>({
    Guwahati: ["Dispur", "Beltola"],
    Shillong: ["Police Bazar"],
    Imphal: [],
    Aizawl: [],
  });

  const handleAdd = () => {
    if (!input.trim() || !selectedCity) return;

    setSubLocalities((prev) => ({
      ...prev,
      [selectedCity]: [
        input.trim(),
        ...(prev[selectedCity] ?? []),
      ],
    }));

    setInput("");
  };

  const currentList: string[] = subLocalities[selectedCity] ?? [];

  return (
    <div className="ads-container">
    <h1 className="ads-title" style={{ marginBottom: "16px" }}>
        SubLocality
    </h1>

    {/* Select City */}
    <div style={{ marginBottom: "16px" }}>
        <div className="ads-form">
        <select
            className="ads-input"
            value={selectedCity}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
            setSelectedCity(e.target.value)
            }
        >
            <option value="">Select city</option>
            {cities.map((c, i) => (
            <option key={i} value={c}>
                {c}
            </option>
            ))}
        </select>
        </div>
    </div>

    {/* Add sublocality */}
    <div style={{ marginBottom: "16px" }}>
        <div className="ads-form">
        <input
            className="ads-input"
            value={input}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setInput(e.target.value)
            }
            placeholder="Add sublocality"
        />
        <button className="ads-btn" onClick={handleAdd}>
            Add
        </button>
        </div>
    </div>

    {/* List header */}
    <div
        className="ads-list-header"
        style={{ marginTop: "20px", marginBottom: "10px" }}
    >
        <h3>SubLocalities</h3>
        <span className="ads-view-all">View All</span>
    </div>

    {/* List */}
    <ul className="ads-list">
        {currentList.slice(0, 5).map((s, i) => (
        <li key={i} className="ads-item">
            {s}
        </li>
        ))}
    </ul>
    </div>
  );
};