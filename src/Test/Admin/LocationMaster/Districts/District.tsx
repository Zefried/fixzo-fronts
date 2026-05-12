import { useEffect, useState } from "react";
import api from "../../../../api/axios";
import { Link } from "react-router-dom";

interface StateType {
  id: number;
  name: string;
}

interface DistrictType {
  id?: number;
  name: string;
  state: string;
  state_id?: number;
  reference_key?: string | null;
  is_active?: number;
  created_at?: string;
  updated_at?: string;
}

export const District = () => {
  const [states, setStates] = useState<StateType[]>([]);

  const [districts, setDistricts] = useState<
    DistrictType[]
  >([]);

  const [selectedState, setSelectedState] =
    useState("");

  const [input, setInput] = useState("");

  // loading states
  const [loading, setLoading] = useState(false);

  const [fetching, setFetching] =
    useState(false);

  // messages
  const [successMessage, setSuccessMessage] =
    useState("");

  const [errorMessage, setErrorMessage] =
    useState("");

  const token = localStorage.getItem("token");

  // =========================
  // FETCH STATES
  // =========================
  const fetchStates = async () => {
    try {
      const response = await api.get(
        "/location/states",
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setStates(response.data || []);
    } catch (error: any) {
      console.error(error);
    }
  };

  // =========================
  // FETCH DISTRICTS
  // =========================
  const fetchDistricts = async () => {
    try {
      setFetching(true);

      const response = await api.get(
        "/location/districts",
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const districtData =
        response.data || [];

      // map state name
      const mappedDistricts =
        districtData.map((district: any) => {
          const matchedState = states.find(
            (state) =>
              state.id === district.state_id
          );

          return {
            ...district,
            state:
              matchedState?.name ||
              "Unknown State",
          };
        });

      setDistricts(mappedDistricts);
    } catch (error: any) {
      console.error(error);

      setErrorMessage(
        error?.response?.data?.message ||
          "Failed to fetch districts."
      );
    } finally {
      setFetching(false);
    }
  };

  // =========================
  // CREATE DISTRICT
  // =========================
  const handleAdd = async () => {
    if (!input.trim()) {
      setErrorMessage(
        "District name is required."
      );

      return;
    }

    if (!selectedState) {
      setErrorMessage(
        "Please select state."
      );

      return;
    }

    try {
      setLoading(true);

      setErrorMessage("");
      setSuccessMessage("");

      const selectedStateData =
        states.find(
          (state) =>
            state.id === Number(selectedState)
        );

      const payload = {
        name: input.trim(),
        state_id: Number(selectedState),
        reference_key: null,
        is_active: true,
      };

      const response = await api.post(
        "/location/districts",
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

      const newDistrict = {
        ...response.data.data,
        state:
          selectedStateData?.name ||
          "Unknown State",
      };

      // optimistic update
      setDistricts((prev) => [
        newDistrict,
        ...prev,
      ]);

      setSuccessMessage(
        response.data.message ||
          "District created successfully."
      );

      setInput("");
      setSelectedState("");
    } catch (error: any) {
      console.error(error);

      setErrorMessage(
        error?.response?.data?.message ||
          "Failed to create district."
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

  useEffect(() => {
    if (states.length > 0) {
      fetchDistricts();
    }
  }, [states]);

  return (
    <div className="ads-container">
      <h1 className="ads-title">
        District
      </h1>

      {/* Form */}
      <div className="ads-form">
        <select
          className="ads-select"
          value={selectedState}
          onChange={(e) =>
            setSelectedState(e.target.value)
          }
        >
          <option value="">
            Select State
          </option>

          {states.map((state) => (
            <option
              key={state.id}
              value={state.id}
            >
              {state.name}
            </option>
          ))}
        </select>

        <input
          className="ads-input"
          value={input}
          onChange={(e) =>
            setInput(e.target.value)
          }
          placeholder="Add district"
        />

        <button
          className="ads-btn"
          onClick={handleAdd}
          disabled={loading}
        >
          {loading ? "Adding..." : "Add"}
        </button>
      </div>

      {/* Success */}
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

      {/* Error */}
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
        <h3>Districts</h3>

       <Link
          to="/dashboard/districts"
          className="ads-view-all"
        >
          {fetching ? "Loading..." : "View All"}
        </Link>
      </div>

      {/* Loading */}
      {fetching ? (
        <p>Loading districts...</p>
      ) : (
        <ul className="ads-list">
          {districts
            .slice(0, 5)
            .map((district) => (
              <li
                key={district.id}
                className="ads-item"
              >
                {district.name} —{" "}
                {district.state}
              </li>
            ))}
        </ul>
      )}

      {/* Empty State */}
      {!fetching &&
        districts.length === 0 && (
          <p>No districts found.</p>
        )}
    </div>
  );
};