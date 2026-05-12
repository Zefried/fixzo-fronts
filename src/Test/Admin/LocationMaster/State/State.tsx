import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../../../api/axios";

interface StateType {
  id: number;
  name: string;
  reference_key: string | null;
  is_active: number;
  created_at?: string;
  updated_at?: string;
}

export const State = () => {
  const [states, setStates] = useState<StateType[]>([]);
  const [input, setInput] = useState("");

  // loading states
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);

  // response messages
  const [successMessage, setSuccessMessage] =
    useState("");

  const [errorMessage, setErrorMessage] =
    useState("");

  // token
  const token = localStorage.getItem("token");

  // =========================
  // FETCH STATES
  // =========================
  const fetchStates = async () => {
    try {
      setFetching(true);
      setErrorMessage("");

      const response = await api.get(
        "/location/states",
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // GET API returns direct array
      setStates(response.data || []);
    } catch (error: any) {
      console.error(error);

      setErrorMessage(
        error?.response?.data?.message ||
          "Failed to fetch states."
      );
    } finally {
      setFetching(false);
    }
  };

  // =========================
  // CREATE STATE
  // =========================
  const handleAdd = async () => {
    if (!input.trim()) {
      setErrorMessage("State name is required.");
      return;
    }

    try {
      setLoading(true);

      // reset messages
      setSuccessMessage("");
      setErrorMessage("");

      const payload = {
        name: input.trim(),
        reference_key: null,
        is_active: true,
      };

      const response = await api.post(
        "/location/states",
        payload,
        {
          headers: {
            Accept: "application/json",
            "Content-Type":
              "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // add newly created state at top
      setStates((prev) => [
        response.data.data,
        ...prev,
      ]);

      setSuccessMessage(
        response.data.message ||
          "State created successfully."
      );

      setInput("");
    } catch (error: any) {
      console.error(error);

      setErrorMessage(
        error?.response?.data?.message ||
          "Failed to create state."
      );
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // INITIAL FETCH
  // =========================
  useEffect(() => {
    fetchStates();
  }, []);

  return (
    <div className="ads-container">
      <h1 className="ads-title">
        Create State
      </h1>

      {/* Form */}
      <div className="ads-form">
        <input
          className="ads-input"
          value={input}
          onChange={(e) =>
            setInput(e.target.value)
          }
          placeholder="Add state"
        />

        <button
          className="ads-btn"
          onClick={handleAdd}
          disabled={loading}
        >
          {loading ? "Adding..." : "Add"}
        </button>
      </div>

      {/* Success Message */}
      {successMessage && (
        <p
          style={{
            color: "green",
            marginTop: "10px",
          }}
        >
          {successMessage}
        </p>
      )}

      {/* Error Message */}
      {errorMessage && (
        <p
          style={{
            color: "red",
            marginTop: "10px",
          }}
        >
          {errorMessage}
        </p>
      )}

      {/* Header */}
      <div className="ads-list-header">
        <h3>Recent States</h3>

        <Link
          to="/dashboard/states"
          className="ads-view-all"
        >
          {fetching ? "Loading..." : "View All"}
        </Link>
      </div>

      {/* Loading */}
      {fetching ? (
        <p>Loading states...</p>
      ) : (
        <ul className="ads-list">
          {states
            .slice(0, 5)
            .map((state) => (
              <li
                key={state.id}
                className="ads-item"
              >
                {state.name}
              </li>
            ))}
        </ul>
      )}

      {/* Empty State */}
      {!fetching &&
        states.length === 0 && (
          <p>No states found.</p>
        )}
    </div>
  );
};