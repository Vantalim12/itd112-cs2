import React, { useState } from "react";
import {
  readCSVFile,
  uploadAllRealData,
} from "../services/realDataUploadService";

function RealDataUploader({ onUploadComplete }) {
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [files, setFiles] = useState({
    civilStatus: null,
    sex: null,
    country: null,
    age: null,
  });

  const handleFileChange = (dataset, file) => {
    setFiles((prev) => ({ ...prev, [dataset]: file }));
  };

  const handleUpload = async () => {
    if (!files.civilStatus && !files.sex && !files.country && !files.age) {
      setMessage("Please select at least one CSV file to upload.");
      return;
    }

    setUploading(true);
    setMessage("Reading CSV files...");

    try {
      const csvContents = {};

      // Read all selected files
      if (files.civilStatus) {
        csvContents.civilStatus = await readCSVFile(files.civilStatus);
      }
      if (files.sex) {
        csvContents.sex = await readCSVFile(files.sex);
      }
      if (files.country) {
        csvContents.country = await readCSVFile(files.country);
      }
      if (files.age) {
        csvContents.age = await readCSVFile(files.age);
      }

      setMessage("Uploading data to Firebase...");
      const results = await uploadAllRealData(csvContents);

      const summary = [];
      if (results.civilStatus)
        summary.push(`Civil Status: ${results.civilStatus} records`);
      if (results.sex) summary.push(`Sex: ${results.sex} records`);
      if (results.country) summary.push(`Country: ${results.country} records`);
      if (results.age) summary.push(`Age: ${results.age} records`);

      setMessage(`Successfully uploaded!\n${summary.join("\n")}`);

      if (onUploadComplete) {
        onUploadComplete();
      }

      // Clear files after 3 seconds
      setTimeout(() => {
        setFiles({
          civilStatus: null,
          sex: null,
          country: null,
          age: null,
        });
        setMessage("");
      }, 5000);
    } catch (error) {
      console.error("Upload error:", error);
      setMessage("Error uploading data: " + error.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="real-data-upload-section">
      <h3>📦 Upload Real Filipino Emigrants Datasets</h3>
      <p className="upload-description">
        Upload the actual CSV files from the Filipino emigrants datasets
        (1981-2020)
      </p>

      <div className="file-upload-grid">
        <div className="file-upload-item">
          <label>
            <strong>Civil Status Data</strong>
            <span className="file-hint">
              Emigrant-1988-2020-CivilStatus.csv
            </span>
          </label>
          <input
            type="file"
            accept=".csv"
            onChange={(e) => handleFileChange("civilStatus", e.target.files[0])}
            disabled={uploading}
          />
          {files.civilStatus && (
            <span className="file-selected">✓ {files.civilStatus.name}</span>
          )}
        </div>

        <div className="file-upload-item">
          <label>
            <strong>Sex Data</strong>
            <span className="file-hint">Emigrant-1981-2020-Sex.csv</span>
          </label>
          <input
            type="file"
            accept=".csv"
            onChange={(e) => handleFileChange("sex", e.target.files[0])}
            disabled={uploading}
          />
          {files.sex && (
            <span className="file-selected">✓ {files.sex.name}</span>
          )}
        </div>

        <div className="file-upload-item">
          <label>
            <strong>Country Data</strong>
            <span className="file-hint">
              Emigrant-1981-2020-MajorCountry.csv
            </span>
          </label>
          <input
            type="file"
            accept=".csv"
            onChange={(e) => handleFileChange("country", e.target.files[0])}
            disabled={uploading}
          />
          {files.country && (
            <span className="file-selected">✓ {files.country.name}</span>
          )}
        </div>

        <div className="file-upload-item">
          <label>
            <strong>Age Data</strong>
            <span className="file-hint">Emigrant-1981-2020-Age.csv</span>
          </label>
          <input
            type="file"
            accept=".csv"
            onChange={(e) => handleFileChange("age", e.target.files[0])}
            disabled={uploading}
          />
          {files.age && (
            <span className="file-selected">✓ {files.age.name}</span>
          )}
        </div>
      </div>

      <button
        onClick={handleUpload}
        disabled={uploading}
        className="btn-primary upload-btn"
      >
        {uploading ? "Uploading..." : "Upload Selected Datasets"}
      </button>

      {message && (
        <div
          className={`upload-message ${
            message.includes("Error") ? "error" : "success"
          }`}
          style={{ whiteSpace: "pre-line" }}
        >
          {message}
        </div>
      )}

      <div className="upload-info">
        <h4>ℹ️ Dataset Information</h4>
        <ul>
          <li>
            <strong>Civil Status:</strong> Emigrants by marital status
            (1988-2020)
          </li>
          <li>
            <strong>Sex:</strong> Emigrants by gender (1981-2020)
          </li>
          <li>
            <strong>Country:</strong> Emigrants by destination country
            (1981-2020)
          </li>
          <li>
            <strong>Age:</strong> Emigrants by age group (1981-2020)
          </li>
        </ul>
        <p className="note">
          📌 You can upload one or multiple datasets. The app will automatically
          parse and store them in Firebase.
        </p>
      </div>
    </div>
  );
}

export default RealDataUploader;
