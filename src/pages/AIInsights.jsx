import Sidebar from "../components/Sidebar";

export default function AIInsights() {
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
        <h1>🤖 AI Insights</h1>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2,1fr)",
            gap: "20px",
          }}
        >
          <div className="card">
            <h3>Top Complaint</h3>
            <p>Hallucinated Information</p>
          </div>

          <div className="card">
            <h3>Most Requested Feature</h3>
            <p>More Practical Examples</p>
          </div>

          <div className="card">
            <h3>Positive Growth</h3>
            <p>+15%</p>
          </div>

          <div className="card">
            <h3>User Satisfaction</h3>
            <p>4.5 / 5</p>
          </div>
        </div>

        <div className="recommend-card">
          <h2>AI Recommendations</h2>

          <ul>
            <li>Improve factual verification</li>
            <li>Add contextual examples</li>
            <li>Reduce response length</li>
            <li>Improve personalization</li>
            <li>Optimize relevance</li>
          </ul>
        </div>
      </div>
    </div>
  );
}