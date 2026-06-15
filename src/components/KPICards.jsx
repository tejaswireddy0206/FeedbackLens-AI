export default function KPICards() {
  const cardStyle = {
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    width: "220px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  };

  return (
    <div
      style={{
        display: "flex",
        gap: "20px",
        marginBottom: "30px",
      }}
    >
      <div style={cardStyle}>
        <h2>12,450</h2>
        <p>Total Feedback</p>
      </div>

      <div style={cardStyle}>
        <h2>68%</h2>
        <p>Positive Feedback</p>
      </div>

      <div style={cardStyle}>
        <h2>12%</h2>
        <p>Negative Feedback</p>
      </div>

      <div style={cardStyle}>
        <h2>4.5/5</h2>
        <p>Satisfaction Score</p>
      </div>
    </div>
  );
}