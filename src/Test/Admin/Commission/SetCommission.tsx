import { useState } from "react";

type Category = {
  id: number;
  name: string;
};

type Commission = {
  category: string;
  rate: number;
};

export const SetCommission = () => {
  const [categories] = useState<Category[]>([
    { id: 1, name: "Electronics" },
    { id: 2, name: "Clothing" },
    { id: 3, name: "Groceries" },
    { id: 4, name: "Furniture" },
    { id: 5, name: "Pharmacy" },
  ]);

  const [commissions, setCommissions] = useState<Commission[]>([
    { category: "Electronics", rate: 10 },
    { category: "Clothing", rate: 8 },
    { category: "Groceries", rate: 5 },
    { category: "Furniture", rate: 12 },
    { category: "Pharmacy", rate: 6 },
  ]);

  const [form, setForm] = useState<Commission>({
    category: "",
    rate: 0,
  });

  const handleChange = <K extends keyof Commission>(
    key: K,
    value: Commission[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleAdd = () => {
    if (!form.category || !form.rate) return;

    setCommissions([form, ...commissions]);
    setForm({ category: "", rate: 0 });
  };

  return (
    <div className="ads-container">
      <h1 className="ads-title">Set Commission</h1>

      {/* Form */}
      <div className="ads-form">
        <div>
          <select
            className="ads-select"
            value={form.category}
            onChange={(e) => handleChange("category", e.target.value)}
          >
            <option value="">Select Category</option>
            {categories.map((c) => (
              <option key={c.id}>{c.name}</option>
            ))}
          </select>

          <input
            className="ads-input"
            type="number"
            placeholder="Commission %"
            value={form.rate || ""}
            onChange={(e) =>
              handleChange("rate", Number(e.target.value))
            }
          />
        </div>

        <div>
          <button className="ads-btn" onClick={handleAdd}>
            Save
          </button>
        </div>
      </div>

      {/* Header */}
      <div className="ads-list-header">
        <h3>Commission Structure</h3>
        <span className="ads-view-all">View All</span>
      </div>

      {/* List */}
      <ul className="ads-list">
        {commissions.slice(0, 5).map((c, i) => (
          <li key={i} className="ads-item">
            {c.category} — {c.rate}%
          </li>
        ))}
      </ul>
    </div>
  );
};