import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../../../api/axios";

interface StateType {
  id: number;
  name: string;
}

interface DistrictType {
  id: number;
  name: string;
  state_id: number;
}

interface BlockType {
  id?: number;
  name: string;
  district: string;
  state: string;
  district_id?: number;
  is_active?: number;
  created_at?: string;
  updated_at?: string;
}

export const Blocks = () => {
  const [states, setStates] = useState<
    StateType[]
  >([]);

  const [districts, setDistricts] =
    useState<DistrictType[]>([]);

  const [blocks, setBlocks] = useState<
    BlockType[]
  >([]);

  const [selectedState, setSelectedState] =
    useState("");

  const [selectedDistrict, setSelectedDistrict] =
    useState("");

  const [input, setInput] = useState("");

  // loading states
  const [loading, setLoading] =
    useState(false);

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
      const response = await api.get(
        "/location/districts",
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setDistricts(response.data || []);
    } catch (error: any) {
      console.error(error);
    }
  };

  // =========================
  // FETCH BLOCKS
  // =========================
  const fetchBlocks = async () => {
    try {
      setFetching(true);

      const response = await api.get(
        "/location/blocks",
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const blockData =
        response.data || [];

      const mappedBlocks = blockData.map(
        (block: any) => {
          const matchedDistrict =
            districts.find(
              (district) =>
                district.id ===
                block.district_id
            );

          const matchedState =
            states.find(
              (state) =>
                state.id ===
                matchedDistrict?.state_id
            );

          return {
            ...block,
            district:
              matchedDistrict?.name ||
              "Unknown District",
            state:
              matchedState?.name ||
              "Unknown State",
          };
        }
      );

      setBlocks(mappedBlocks);
    } catch (error: any) {
      console.error(error);

      setErrorMessage(
        error?.response?.data?.message ||
          "Failed to fetch blocks."
      );
    } finally {
      setFetching(false);
    }
  };

  // =========================
  // FILTER DISTRICTS
  // =========================
  const filteredDistricts =
    districts.filter(
      (district) =>
        district.state_id ===
        Number(selectedState)
    );

  // =========================
  // CREATE BLOCK
  // =========================
  const handleAdd = async () => {
    if (!input.trim()) {
      setErrorMessage(
        "Block name is required."
      );

      return;
    }

    if (!selectedState) {
      setErrorMessage(
        "Please select state."
      );

      return;
    }

    if (!selectedDistrict) {
      setErrorMessage(
        "Please select district."
      );

      return;
    }

    try {
      setLoading(true);

      setErrorMessage("");
      setSuccessMessage("");

      const selectedDistrictData =
        districts.find(
          (district) =>
            district.id ===
            Number(selectedDistrict)
        );

      const selectedStateData =
        states.find(
          (state) =>
            state.id ===
            Number(selectedState)
        );

      const payload = {
        name: input.trim(),
        district_id:
          Number(selectedDistrict),
        is_active: true,
      };

      const response = await api.post(
        "/location/blocks",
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

      const newBlock = {
        ...response.data.data,
        district:
          selectedDistrictData?.name ||
          "Unknown District",
        state:
          selectedStateData?.name ||
          "Unknown State",
      };

      // optimistic update
      setBlocks((prev) => [
        newBlock,
        ...prev,
      ]);

      setSuccessMessage(
        response.data.message ||
          "Block created successfully."
      );

      setInput("");
      setSelectedState("");
      setSelectedDistrict("");
    } catch (error: any) {
      console.error(error);

      setErrorMessage(
        error?.response?.data?.message ||
          "Failed to create block."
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
    fetchDistricts();
  }, []);

  useEffect(() => {
    if (
      states.length > 0 &&
      districts.length > 0
    ) {
      fetchBlocks();
    }
  }, [states, districts]);

  return (
    <div className="ads-container">
      <h1 className="ads-title">
        Blocks
      </h1>

      {/* Form */}
      <div className="ads-form">
        <select
          className="ads-select"
          value={selectedState}
          onChange={(e) => {
            setSelectedState(
              e.target.value
            );

            setSelectedDistrict("");
          }}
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

        <select
          className="ads-select"
          value={selectedDistrict}
          onChange={(e) =>
            setSelectedDistrict(
              e.target.value
            )
          }
          disabled={!selectedState}
        >
          <option value="">
            Select District
          </option>

          {filteredDistricts.map(
            (district) => (
              <option
                key={district.id}
                value={district.id}
              >
                {district.name}
              </option>
            )
          )}
        </select>

        <input
          className="ads-input"
          value={input}
          onChange={(e) =>
            setInput(e.target.value)
          }
          placeholder="Add block"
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
        <h3>Blocks</h3>

        <Link
          to="/dashboard/blocks"
          className="ads-view-all"
        >
          {fetching
            ? "Loading..."
            : "View All"}
        </Link>
      </div>

      {/* Loading */}
      {fetching ? (
        <p>Loading blocks...</p>
      ) : (
        <ul className="ads-list">
          {blocks
            .slice(0, 5)
            .map((block) => (
              <li
                key={block.id}
                className="ads-item"
              >
                {block.name} —{" "}
                {block.district},{" "}
                {block.state}
              </li>
            ))}
        </ul>
      )}

      {/* Empty State */}
      {!fetching &&
        blocks.length === 0 && (
          <p>No blocks found.</p>
        )}
    </div>
  );
};