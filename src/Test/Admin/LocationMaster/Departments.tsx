import { useState } from "react";

type District = {
  name: string;
  state: string;
};

type Block = {
  name: string;
  state: string;
  district: string;
};

type Department = {
  state: string;
  district: string;
  block: string;
  deptName: string;
  employee: string;
  phone: string;
  password: string;
};

type FormState = Department;

export const Departments = () => {
  const [states] = useState<string[]>(["Assam", "Meghalaya"]);

  const [districts] = useState<District[]>([
    { name: "Kamrup", state: "Assam" },
    { name: "Dibrugarh", state: "Assam" },
    { name: "East Khasi Hills", state: "Meghalaya" },
  ]);

  const [blocks] = useState<Block[]>([
    { name: "Block A", state: "Assam", district: "Kamrup" },
    { name: "Block B", state: "Assam", district: "Dibrugarh" },
    { name: "Block C", state: "Meghalaya", district: "East Khasi Hills" },
  ]);

  const [departments, setDepartments] = useState<Department[]>([
    {
      state: "Assam",
      district: "Kamrup",
      block: "Block A",
      deptName: "Health",
      employee: "John",
      phone: "1234567890",
      password: "1234",
    },
    {
      state: "Assam",
      district: "Dibrugarh",
      block: "Block B",
      deptName: "Education",
      employee: "Rahul",
      phone: "9876543210",
      password: "1234",
    },
    {
      state: "Meghalaya",
      district: "East Khasi Hills",
      block: "Block C",
      deptName: "Transport",
      employee: "Amit",
      phone: "9999999999",
      password: "1234",
    },
    {
      state: "Assam",
      district: "Kamrup",
      block: "Block A",
      deptName: "Water",
      employee: "Neha",
      phone: "8888888888",
      password: "1234",
    },
    {
      state: "Meghalaya",
      district: "East Khasi Hills",
      block: "Block C",
      deptName: "Power",
      employee: "Riya",
      phone: "7777777777",
      password: "1234",
    },
  ]);

  const [form, setForm] = useState<FormState>({
    state: "",
    district: "",
    block: "",
    deptName: "",
    employee: "",
    phone: "",
    password: "",
  });

  const filteredDistricts = districts.filter(
    (d) => d.state === form.state
  );

  const filteredBlocks = blocks.filter(
    (b) =>
      b.state === form.state &&
      b.district === form.district
  );

  const handleChange = <K extends keyof FormState>(
    key: K,
    value: FormState[K]
  ) => {
    setForm((prev) => ({
      ...prev,
      [key]: value,
      ...(key === "state" ? { district: "", block: "" } : {}),
      ...(key === "district" ? { block: "" } : {}),
    }));
  };

  const handleAdd = () => {
    if (!form.state || !form.district || !form.block || !form.deptName) return;

    setDepartments([form, ...departments]);

    setForm({
      state: "",
      district: "",
      block: "",
      deptName: "",
      employee: "",
      phone: "",
      password: "",
    });
  };

  return (
    <div className="ads-container">
      <h1 className="ads-title">Departments</h1>

      {/* Form */}
      <div className="ads-form">
        {/* Row 1 */}
        <div>
          <select
            className="ads-select"
            value={form.state}
            onChange={(e) => handleChange("state", e.target.value)}
          >
            <option value="">Select State</option>
            {states.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>

          <select
            className="ads-select"
            value={form.district}
            onChange={(e) => handleChange("district", e.target.value)}
            disabled={!form.state}
          >
            <option value="">Select District</option>
            {filteredDistricts.map((d) => (
              <option key={d.name}>{d.name}</option>
            ))}
          </select>

          <select
            className="ads-select"
            value={form.block}
            onChange={(e) => handleChange("block", e.target.value)}
            disabled={!form.district}
          >
            <option value="">Select Block</option>
            {filteredBlocks.map((b) => (
              <option key={b.name}>{b.name}</option>
            ))}
          </select>
        </div>

        {/* Row 2 */}
        <div>
          <input
            className="ads-input"
            placeholder="Department Name"
            value={form.deptName}
            onChange={(e) => handleChange("deptName", e.target.value)}
          />

          <input
            className="ads-input"
            placeholder="Employee Name"
            value={form.employee}
            onChange={(e) => handleChange("employee", e.target.value)}
          />
        </div>

        {/* Row 3 */}
        <div>
          <input
            className="ads-input"
            placeholder="Phone"
            value={form.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
          />

          <input
            className="ads-input"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => handleChange("password", e.target.value)}
          />
        </div>

        {/* Row 4 */}
        <div>
          <button className="ads-btn" onClick={handleAdd}>
            Add
          </button>
        </div>
      </div>

      {/* Header */}
      <div className="ads-list-header">
        <h3>Departments</h3>
        <span className="ads-view-all">View All</span>
      </div>

      {/* List */}
      <ul className="ads-list">
        {departments.slice(0, 5).map((d, i) => (
          <li key={i} className="ads-item">
            {d.deptName} — {d.block}, {d.district}, {d.state}
          </li>
        ))}
      </ul>
    </div>
  );
};