import './AddAgent.css'
import { useNavigate } from "react-router-dom";

export const AddAgent = () => {
  const navigate = useNavigate();

  return (
    <div className="ada-container">
      <h1 className="ada-title">Add Agent</h1>

      {/* PHOTO UPLOAD */}
      <div className="ada-card">
        <h2 className="ada-section-title">Agent Photo</h2>

        <div className="ada-photo-upload">
          <input
            type="file"
            className="ada-file-input"
            accept="image/*"
          />
        </div>
      </div>

      {/* FULL NAME */}
      <div className="ada-card">
        <h2 className="ada-section-title">Full Name</h2>

        <div className="ada-row">
          <input
            className="ada-input"
            placeholder="First Name"
          />

          <input
            className="ada-input"
            placeholder="Middle Name"
          />

          <input
            className="ada-input"
            placeholder="Last Name"
          />
        </div>
      </div>

      {/* GUARDIAN DETAILS */}
      <div className="ada-card">
        <h2 className="ada-section-title">Guardian Details</h2>

        <select className="ada-input">
          <option value="">Select Relation</option>
          <option value="father">Father</option>
          <option value="mother">Mother</option>
          <option value="spouse">Spouse</option>
          <option value="other">Other</option>
        </select>

        <div
          className="ada-row"
          style={{ marginTop: "10px" }}
        >
          <input
            className="ada-input"
            placeholder="First Name"
          />

          <input
            className="ada-input"
            placeholder="Middle Name"
          />

          <input
            className="ada-input"
            placeholder="Last Name"
          />
        </div>
      </div>

      {/* PERMANENT ADDRESS */}
      <div className="ada-card">
        <h2 className="ada-section-title">Permanent Address</h2>

        <textarea
          className="ada-textarea"
          placeholder="Full Address"
        />

        <input
          className="ada-input"
          placeholder="PIN Code"
        />
      </div>

      {/* PRESENT ADDRESS */}
      <div className="ada-card">
        <h2 className="ada-section-title">Present Address</h2>

        <textarea
          className="ada-textarea"
          placeholder="Full Address"
        />

        <input
          className="ada-input"
          placeholder="PIN Code"
        />
      </div>

      {/* CONTACT DETAILS */}
      <div className="ada-card">
        <h2 className="ada-section-title">Contact Details</h2>

        <div className="ada-row">
          <input
            className="ada-input"
            placeholder="Phone Number"
          />

          <input
            className="ada-input"
            placeholder="Alternate Mobile Number"
          />
        </div>
      </div>

      {/* ACCOUNT DETAILS */}
      <div className="ada-card">
        <h2 className="ada-section-title">Account Details</h2>

        <div className="ada-row">
          <input
            className="ada-input"
            placeholder="Username"
          />

          <input
            type="email"
            className="ada-input"
            placeholder="Email Address"
          />
        </div>

        <div
          className="ada-row"
          style={{ marginTop: "10px" }}
        >
          <input
            type="password"
            className="ada-input"
            placeholder="Password"
          />

          <select className="ada-input">
            <option value="">
              Select Department
            </option>

            <option value="1">
              Department 1
            </option>

            <option value="2">
              Department 2
            </option>
          </select>
        </div>
      </div>

      {/* EMPLOYMENT DETAILS */}
      <div className="ada-card">
        <h2 className="ada-section-title">
          Employment Details
        </h2>

        <div className="ada-row">
          <div>
            <p>Joining Date</p>

            <input
              type="date"
              className="ada-input"
            />
          </div>

          <div>
            <p>Resignation Date</p>

            <input
              type="date"
              className="ada-input"
            />
          </div>
        </div>
      </div>

      {/* ILP NUMBER */}
      <div className="ada-card">
        <h2 className="ada-section-title">
          ILP Registration Number
        </h2>

        <input
          className="ada-input"
          placeholder="Enter ILP Number"
        />
      </div>

      {/* ILP DOCUMENT */}
      <div className="ada-card">
        <h2 className="ada-section-title">
          ILP Document (KYC - Arunachal Pradesh)
        </h2>

        <div className="ada-row">
          <div>
            <p>Issue Date</p>

            <input
              type="date"
              className="ada-input"
            />
          </div>

          <div>
            <p>Expiry Date</p>

            <input
              type="date"
              className="ada-input"
            />
          </div>
        </div>
      </div>

      {/* GOVERNMENT ID */}
      <div className="ada-card">
        <h2 className="ada-section-title">
          ID Proof (Only Government IDs)
        </h2>

        <div className="ada-row">
          <input
            className="ada-input"
            placeholder="Document Title"
          />
        </div>

        <div
          className="ada-photo-upload"
          style={{ marginTop: "10px" }}
        >
          <input
            type="file"
            className="ada-file-input"
          />
        </div>
      </div>

      {/* BANK DETAILS */}
      <div className="ada-card">
        <h2 className="ada-section-title">
          Bank Details
        </h2>

        <div className="ada-row">
          <input
            className="ada-input"
            placeholder="Account Number"
          />

          <input
            className="ada-input"
            placeholder="Account Holder Name"
          />
        </div>

        <div
          className="ada-row"
          style={{ marginTop: "10px" }}
        >
          <input
            className="ada-input"
            placeholder="Bank Name"
          />

          <input
            className="ada-input"
            placeholder="IFSC Code"
          />
        </div>
      </div>

      {/* QR CODE */}
      <div className="ada-card">
        <h2 className="ada-section-title">
          QR Code Upload
        </h2>

        <div className="ada-photo-upload">
          <input
            type="file"
            className="ada-file-input"
          />
        </div>
      </div>

      {/* UPI ID */}
      <div className="ada-card">
        <h2 className="ada-section-title">
          UPI ID
        </h2>

        <input
          type="text"
          className="ada-input"
          placeholder="Enter UPI ID"
        />
      </div>

      {/* ACTION */}
      <div className="ada-actions">
        <button
          className="ada-btn"
          onClick={() =>
            navigate("/dashboard/view-agents")
          }
        >
          Save Agent
        </button>
      </div>
    </div>
  );
};