import { useState } from "react";
import './Style/ReleaseCommission.css';

type Agent = {
  id: number;
  name: string;
  phone: string;
};

type AgentData = {
  workers: number;
  pendingWorkers: number;
  earned: number;
  lifetime: number;
  history: { amount: number; date: string }[];
};

export const ReleaseCommission = () => {
  const today = new Date().toISOString().split("T")[0];

  const [flatCommission, setFlatCommission] = useState<number>(30);
  const [isEditingFlat, setIsEditingFlat] = useState(false);
  const [tempFlat, setTempFlat] = useState(flatCommission);

  const [agents] = useState<Agent[]>([
    { id: 1, name: "John", phone: "9999999991" },
    { id: 2, name: "Rahul", phone: "9999999992" },
    { id: 3, name: "Amit", phone: "9999999993" },
  ]);

  const [agentData, setAgentData] = useState<Record<number, AgentData>>({
    1: {
      workers: 19,
      pendingWorkers: 21,
      earned: 5000,
      lifetime: 12000,
      history: [{ amount: 500, date: today }],
    },
    2: {
      workers: 10,
      pendingWorkers: 5,
      earned: 2000,
      lifetime: 8000,
      history: [{ amount: 300, date: today }],
    },
    3: {
      workers: 15,
      pendingWorkers: 8,
      earned: 3500,
      lifetime: 9000,
      history: [{ amount: 400, date: today }],
    },
  });

  const [search, setSearch] = useState("");
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [releaseAmount, setReleaseAmount] = useState<number>(0);

  const filteredAgents = agents.filter((a) =>
    a.name.toLowerCase().includes(search.toLowerCase())
  );

  const data = selectedAgent ? agentData[selectedAgent.id] : null;

  const handleRelease = () => {
    if (!selectedAgent || !releaseAmount || !data) return;

    setAgentData((prev) => ({
      ...prev,
      [selectedAgent.id]: {
        ...data,
        earned: data.earned - releaseAmount,
        history: [{ amount: releaseAmount, date: today }, ...data.history],
      },
    }));

    setReleaseAmount(0);
  };

  const handleSaveFlat = () => {
    setFlatCommission(tempFlat);
    setIsEditingFlat(false);
  };

  return (
    <div className="cmr-container">
      <h1 className="cmr-title">Release Commission</h1>

      {/* Flat Commission */}
      <div className="cmr-section">
        <label>Flat Commission</label>

        {!isEditingFlat ? (
          <div>
            ₹{flatCommission}{" "}
            <span
              className="cmr-link"
              onClick={() => {
                setTempFlat(flatCommission);
                setIsEditingFlat(true);
              }}
            >
              ✏️ Edit
            </span>
          </div>
        ) : (
          <div>
            <input
              className="cmr-input"
              type="number"
              value={tempFlat}
              onChange={(e) => setTempFlat(Number(e.target.value))}
            />
            <button className="cmr-btn" onClick={handleSaveFlat}>
              Save
            </button>
          </div>
        )}
      </div>

      {/* Search */}
      <div className="cmr-section">
        <input
          className="cmr-input"
          placeholder="Search agent..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Agent List */}
      <div className="cmr-section">
        {filteredAgents.map((a) => (
          <div
            key={a.id}
            className="cmr-agent-item"
            onClick={() => setSelectedAgent(a)}
          >
            {a.name}
          </div>
        ))}
      </div>

      {/* Selected Agent */}
      {selectedAgent && data && (
        <>
          <div className="cmr-section cmr-agent-card">
            <div className="cmr-agent-name">{selectedAgent.name}</div>
            <div className="cmr-agent-meta">ID: {selectedAgent.id}</div>
            <div className="cmr-agent-meta">
              Phone: {selectedAgent.phone}
            </div>
          </div>

          {/* Cards */}
          <div className="cmr-section cmr-cards">
            <div className="cmr-card cmr-card-earned">
              <strong>Commission Earned</strong>
              <div>₹{data.earned}</div>
              <div>Workers: {data.workers}</div>
            </div>

            <div className="cmr-card cmr-card-pending">
              <strong>Pending Commission</strong>
              <div>Workers: {data.pendingWorkers}</div>
              <div>₹{data.pendingWorkers * flatCommission}</div>
            </div>

            <div className="cmr-card cmr-card-lifetime">
              <strong>Lifetime Commission</strong>
              <div>₹{data.lifetime}</div>
            </div>
          </div>

          {/* Release */}
          <div className="cmr-section">
            <input
              className="cmr-input"
              type="number"
              placeholder="Enter amount to release"
              value={releaseAmount || ""}
              onChange={(e) => setReleaseAmount(Number(e.target.value))}
            />
            <button className="cmr-btn" onClick={handleRelease}>
              Release
            </button>
          </div>

          {/* History */}
          <div className="cmr-section">
            <h3>Recent Releases</h3>
            <ul>
              {data.history.slice(0, 5).map((h, i) => (
                <li key={i}>
                  ₹{h.amount} — {h.date}
                </li>
              ))}
            </ul>
            <div className="cmr-link">
              View Commission History
            </div>
          </div>
        </>
      )}
    </div>
  );
};