import { useEffect, useState } from "react";
import api from "../../../../api/axios";

interface DistrictType {
  id: number;
  name: string;
  reference_key: string | null;
  is_active: number;
  state_id: number;
  created_at?: string;
  updated_at?: string;
}

export const DistrictList = () => {
  const [districts, setDistricts] = useState<
    DistrictType[]
  >([]);

  const [selectedDistrict, setSelectedDistrict] =
    useState<DistrictType | null>(null);

  const [editName, setEditName] =
    useState("");

  const [editReferenceKey, setEditReferenceKey] =
    useState("");

  // loading states
  const [loading, setLoading] =
    useState(false);

  const [detailsLoading, setDetailsLoading] =
    useState(false);

  const [updateLoading, setUpdateLoading] =
    useState(false);

  // messages
  const [successMessage, setSuccessMessage] =
    useState("");

  const [errorMessage, setErrorMessage] =
    useState("");

  const token = localStorage.getItem("token");

  // =========================
  // FETCH DISTRICTS
  // =========================
  const fetchDistricts = async () => {
    try {
      setLoading(true);

      setErrorMessage("");

      const response = await api.get(
        "/location/districts",
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // GET API returns direct array
      setDistricts(response.data || []);
    } catch (error: any) {
      console.error(error);

      setErrorMessage(
        error?.response?.data?.message ||
          "Failed to fetch districts."
      );
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // FETCH SINGLE DISTRICT
  // =========================
  const fetchSingleDistrict = async (
    id: number
  ) => {
    try {
      setDetailsLoading(true);

      setErrorMessage("");
      setSuccessMessage("");

      const response = await api.get(
        `/location/districts/${id}`,
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const districtData = response.data;

      setSelectedDistrict(districtData);

      // prefill edit form
      setEditName(
        districtData.name || ""
      );

      setEditReferenceKey(
        districtData.reference_key || ""
      );

      setSuccessMessage(
        "District details loaded."
      );
    } catch (error: any) {
      console.error(error);

      setErrorMessage(
        error?.response?.data?.message ||
          "Failed to fetch district details."
      );
    } finally {
      setDetailsLoading(false);
    }
  };

  // =========================
  // UPDATE DISTRICT
  // =========================
  const handleUpdateDistrict =
    async () => {
      if (!selectedDistrict) return;

      if (!editName.trim()) {
        setErrorMessage(
          "District name is required."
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
          state_id:
            selectedDistrict.state_id,
          is_active:
            selectedDistrict.is_active,
        };

        const response = await api.put(
          `/location/districts/${selectedDistrict.id}`,
          payload,
          {
            headers: {
              Accept:
                "application/json",
              "Content-Type":
                "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const updatedDistrict =
          response.data.data ||
          response.data;

        // update selected district
        setSelectedDistrict(
          updatedDistrict
        );

        // optimistic update
        setDistricts((prev) =>
          prev.map((district) =>
            district.id ===
            updatedDistrict.id
              ? updatedDistrict
              : district
          )
        );

        setSuccessMessage(
          response.data.message ||
            "District updated successfully."
        );
      } catch (error: any) {
        console.error(error);

        setErrorMessage(
          error?.response?.data?.message ||
            "Failed to update district."
        );
      } finally {
        setUpdateLoading(false);
      }
    };

  // =========================
  // INITIAL FETCH
  // =========================
  useEffect(() => {
    fetchDistricts();
  }, []);

  return (
    <div className="ads-container">
      <h1 className="ads-title">
        Districts List
      </h1>

      {/* Success */}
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

      {/* Error */}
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
        <p>Loading districts...</p>
      ) : (
        <ul className="ads-list">
          {districts.map((district) => (
            <li
              key={district.id}
              className="ads-item"
              style={{
                display: "flex",
                justifyContent:
                  "space-between",
                alignItems: "center",
              }}
            >
              <span>
                {district.name}
              </span>

              <button
                className="ads-btn"
                onClick={() =>
                  fetchSingleDistrict(
                    district.id
                  )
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
        districts.length === 0 && (
          <p>No districts found.</p>
        )}

      {/* District Details */}
      {detailsLoading ? (
        <p style={{ marginTop: "20px" }}>
          Loading district details...
        </p>
      ) : (
        selectedDistrict && (
          <div
            style={{
              marginTop: "20px",
              border: "1px solid #ddd",
              padding: "15px",
              borderRadius: "10px",
            }}
          >
            <h3>Edit District</h3>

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
                placeholder="District name"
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
              {selectedDistrict.is_active
                ? "Active"
                : "Inactive"}
            </p>

            {/* Created */}
            <p>
              <strong>
                Created At:
              </strong>{" "}
              {
                selectedDistrict.created_at
              }
            </p>

            {/* Save */}
            <button
              className="ads-btn"
              onClick={
                handleUpdateDistrict
              }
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