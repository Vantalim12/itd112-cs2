import React, { useState } from "react";
import Papa from "papaparse";
import { bulkUploadEmigrants } from "../services/bulkUploadService";

function CSVUpload({ onUploadComplete }) {
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setUploading(true);
    setMessage("Parsing CSV file...");

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: async (results) => {
        try {
          const data = results.data.map((row) => ({
            year: parseInt(row.year) || 0,
            single: parseInt(row.single) || 0,
            married: parseInt(row.married) || 0,
            widower: parseInt(row.widower) || 0,
            separated: parseInt(row.separated) || 0,
            divorced: parseInt(row.divorced) || 0,
            notReported:
              parseInt(
                row.notReported || row["not reported"] || row["Not Reported"]
              ) || 0,
          }));

          setMessage(`Uploading ${data.length} records to Firebase...`);
          await bulkUploadEmigrants(data);
          setMessage(`Successfully uploaded ${data.length} records!`);

          if (onUploadComplete) {
            onUploadComplete();
          }

          // Clear message after 3 seconds
          setTimeout(() => setMessage(""), 3000);
        } catch (error) {
          console.error("Upload error:", error);
          setMessage("Error uploading data: " + error.message);
        } finally {
          setUploading(false);
          event.target.value = ""; // Reset file input
        }
      },
      error: (error) => {
        console.error("Parse error:", error);
        setMessage("Error parsing CSV: " + error.message);
        setUploading(false);
      },
    });
  };

  return (
    <div className="csv-upload-section">
      <h3>Upload CSV Data</h3>
      <div className="csv-upload-container">
        <input
          type="file"
          accept=".csv"
          onChange={handleFileUpload}
          disabled={uploading}
          id="csv-file-input"
        />
        <label htmlFor="csv-file-input" className="csv-upload-label">
          {uploading ? "Uploading..." : "Choose CSV File"}
        </label>
        {message && (
          <p
            className={`upload-message ${
              message.includes("Error") ? "error" : "success"
            }`}
          >
            {message}
          </p>
        )}
      </div>
      <p className="csv-format-info">
        CSV format: year, single, married, widower, separated, divorced,
        notReported
      </p>
    </div>
  );
}

export default CSVUpload;
