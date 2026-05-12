import { useEffect, useState } from "react";
import api from "../../../../api/axios";

interface StateType {
  id: number;
  name: string;
  reference_key: string | null;
  is_active: number;
  created_at?: string;
  updated_at?: string;
}

export const StateList = () => {
  const [states, setStates] = useState<StateType[]>([]);
  const [selectedState, setSelectedState] =
    useState<StateType | null>(null);

  const [editName, setEditName] = useState("");
  const [editReferenceKey, setEditReferenceKey] =
    useState("");

  const [loading, setLoading] = useState(false);

  const [detailsLoading, setDetailsLoading] =
    useState(false);

  const [updateLoading, setUpdateLoading] =
    useState(false);

  const [errorMessage, setErrorMessage] =
    useState("");

  const [successMessage, setSuccessMessage] =
    useState("");

  const token = localStorage.getItem("token");

  // =========================
  // FETCH ALL STATES
  // =========================
  const fetchStates = async () => {
    try {
      setLoading(true);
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
      setLoading(false);
    }
  };

  // =========================
  // FETCH SINGLE STATE
  // =========================
  const fetchSingleState = async (
    id: number
  ) => {
    try {
      setDetailsLoading(true);

      setErrorMessage("");
      setSuccessMessage("");

      const response = await api.get(
        `/location/states/${id}`,
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const stateData = response.data;

      setSelectedState(stateData);

      // prefill edit form
      setEditName(stateData.name || "");

      setEditReferenceKey(
        stateData.reference_key || ""
      );

      setSuccessMessage(
        "State details loaded."
      );
    } catch (error: any) {
      console.error(error);

      setErrorMessage(
        error?.response?.data?.message ||
          "Failed to fetch state details."
      );
    } finally {
      setDetailsLoading(false);
    }
  };

  // =========================
  // UPDATE STATE
  // =========================
  const handleUpdateState = async () => {
    if (!selectedState) return;

    if (!editName.trim()) {
      setErrorMessage(
        "State name is required."
      );

      return;
    }

    try {
      setUpdateLoading(true);

      setErrorMessage("");
      setSuccessMessage("");

      const payload = {
        name: editName,
        reference_key:
          editReferenceKey || null,
        is_active:
          selectedState.is_active,
      };

      const response = await api.put(
        `/location/states/${selectedState.id}`,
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

      const updatedState =
        response.data.data ||
        response.data;

      // update selected state
      setSelectedState(updatedState);

      // update list instantly
      setStates((prev) =>
        prev.map((state) =>
          state.id === updatedState.id
            ? updatedState
            : state
        )
      );

      setSuccessMessage(
        response.data.message ||
          "State updated successfully."
      );
    } catch (error: any) {
      console.error(error);

      setErrorMessage(
        error?.response?.data?.message ||
          "Failed to update state."
      );
    } finally {
      setUpdateLoading(false);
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
        States List
      </h1>

      {/* Success Message */}
      {successMessage && (
        <p
          style={{
            color: "green",
            marginBottom: "10px",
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
            marginBottom: "10px",
          }}
        >
          {errorMessage}
        </p>
      )}

      {/* Loading */}
      {loading ? (
        <p>Loading states...</p>
      ) : (
        <ul className="ads-list">
          {states.map((state) => (
            <li
              key={state.id}
              className="ads-item"
              style={{
                display: "flex",
                justifyContent:
                  "space-between",
                alignItems: "center",
              }}
            >
              <span>{state.name}</span>

              <button
                className="ads-btn"
                onClick={() =>
                  fetchSingleState(state.id)
                }
              >
                Edit
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* Empty State */}
      {!loading &&
        states.length === 0 && (
          <p>No states found.</p>
        )}

      {/* State Details */}
      {detailsLoading ? (
        <p style={{ marginTop: "20px" }}>
          Loading state details...
        </p>
      ) : (
        selectedState && (
          <div
            style={{
              marginTop: "20px",
              border: "1px solid #ddd",
              padding: "15px",
              borderRadius: "10px",
            }}
          >
            <h3>Edit State</h3>

            {/* Name */}
            <div
              style={{
                marginBottom: "15px",
              }}
            >
              <label>Name</label>

              <input
                className="ads-input"
                value={editName}
                onChange={(e) =>
                  setEditName(
                    e.target.value
                  )
                }
                placeholder="State name"
              />
            </div>

            {/* Reference Key */}
            <div
              style={{
                marginBottom: "15px",
              }}
            >
              <label>
                Reference Key
              </label>

              <input
                className="ads-input"
                value={editReferenceKey}
                onChange={(e) =>
                  setEditReferenceKey(
                    e.target.value
                  )
                }
                placeholder="Reference key"
              />
            </div>

            {/* Status */}
            <p>
              <strong>Status:</strong>{" "}
              {selectedState.is_active
                ? "Active"
                : "Inactive"}
            </p>

            {/* Created */}
            <p>
              <strong>
                Created At:
              </strong>{" "}
              {selectedState.created_at}
            </p>

            {/* Save */}
            <button
              className="ads-btn"
              onClick={handleUpdateState}
              disabled={updateLoading}
            >
              {updateLoading
                ? "Saving..."
                : "Save Changes"}
            </button>
          </div>
        )
      )}
    </div>
  );
};