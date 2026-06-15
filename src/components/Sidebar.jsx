import { Link } from "react-router-dom";

export default function Sidebar() {
  const linkStyle = {
    color: "white",
    textDecoration: "none",
    display: "block",
    padding: "12px",
    borderRadius: "8px",
    marginBottom: "10px",
    backgroundColor: "rgba(255,255,255,0.1)",
  };

  return (
    <div
      style={{
        width: "250px",
        background: "#1E3A8A",
        color: "white",
        minHeight: "100vh",
        padding: "20px",
      }}
    >
      <h2>🤖 FeedbackLens AI</h2>

      <hr />

      <Link to="/" style={linkStyle}>
        🏠 Dashboard
      </Link>

      <Link to="/feedback" style={linkStyle}>
        📊 Feedback Analysis
      </Link>

      <Link to="/insights" style={linkStyle}>
        🤖 AI Insights
      </Link>
<Link
  to="/live-analysis"
  style={linkStyle}
>
  🤖 Live AI Analysis
</Link>
      <Link to="/settings" style={linkStyle}>
        ⚙️ Settings
      </Link>
    </div>
  );
}