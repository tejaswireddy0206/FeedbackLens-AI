import { useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";

export default function LiveAnalysis() {
  const [feedback, setFeedback] = useState("");
  const [result, setResult] = useState(null);

  const analyzeFeedback = async () => {
    try {
      const response = await axios.post(
        "http://127.0.0.1:5000/analyze",
        {
          feedback,
        }
      );

      setResult(response.data);
    } catch (error) {
      console.error(error);
      alert("Could not connect to backend");
    }
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div
        style={{
          flex: 1,
          padding: "30px",
          background: "#F5F7FA",
          minHeight: "100vh",
        }}
      >
        <h1>🤖 Real-Time AI Feedback Analysis</h1>

        <textarea
          rows="5"
          cols="70"
          placeholder="Enter user feedback..."
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
        />

        <br />
        <br />

        <button onClick={analyzeFeedback}>
          Analyze Feedback
        </button>

        {result && (
          <div
            style={{
              marginTop: "30px",
              background: "white",
              padding: "20px",
              borderRadius: "10px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            }}
          >
            <h2>Analysis Result</h2>

            <p>
              <strong>Feedback:</strong>{" "}
              {result.feedback}
            </p>

            <p>
              <strong>Sentiment:</strong>{" "}
              {result.sentiment}
            </p>

            <p>
              <strong>Recommendation:</strong>{" "}
              {result.recommendation}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}