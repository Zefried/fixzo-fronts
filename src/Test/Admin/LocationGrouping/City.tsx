import { useState } from "react";

export const City = () => {
  const [cities, setCities] = useState([
    "Guwahati",
    "Shillong",
    "Imphal",
    "Aizawl",
    "Kohima",
    "Agartala",
    "Itanagar",
    "Gangtok",
  ]);

  const [input, setInput] = useState("");

  const handleAdd = () => {
    if (!input.trim()) return;
    setCities([input.trim(), ...cities]); // add to top
    setInput("");
  };

  return (
    <div className="ads-container">
      <h1 className="ads-title">City</h1>

      {/* Form */}
      <div className="ads-form">
        <input
          className="ads-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add city"
        />
        <button className="ads-btn" onClick={handleAdd}>
          Add
        </button>
      </div>

      {/* List header */}
      <div className="ads-list-header">
        <h3>Cities</h3>
        <span className="ads-view-all">View All</span>
      </div>

      {/* List (first 5 only) */}
      <ul className="ads-list">
        {cities.slice(0, 5).map((c, i) => (
          <li key={i} className="ads-item">
            {c}
          </li>
        ))}
      </ul>
    </div>
  );
};