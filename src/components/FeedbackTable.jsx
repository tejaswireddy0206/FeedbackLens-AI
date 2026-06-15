export default function FeedbackTable() {
  const feedbacks = [
    {
      comment: "Answer was too lengthy",
      sentiment: "Negative",
      category: "Response Length",
      recommendation: "Shorten responses",
    },
    {
      comment: "Very helpful explanation",
      sentiment: "Positive",
      category: "Quality",
      recommendation: "Keep current style",
    },
    {
      comment: "Incorrect information",
      sentiment: "Negative",
      category: "Accuracy",
      recommendation: "Add fact checking",
    },
  ];

  return (
    <div
      style={{
        background: "white",
        padding: "20px",
        marginTop: "20px",
        borderRadius: "10px",
      }}
    >
      <h2>Recent User Feedback</h2>

      <table
        border="1"
        width="100%"
        style={{ borderCollapse: "collapse" }}
      >
        <thead>
          <tr>
            <th>Comment</th>
            <th>Sentiment</th>
            <th>Category</th>
            <th>Recommendation</th>
          </tr>
        </thead>

        <tbody>
          {feedbacks.map((item, index) => (
            <tr key={index}>
              <td>{item.comment}</td>
              <td>{item.sentiment}</td>
              <td>{item.category}</td>
              <td>{item.recommendation}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}