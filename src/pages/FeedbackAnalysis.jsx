import Sidebar from "../components/Sidebar";

export default function FeedbackAnalysis() {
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
        <h1>📊 Feedback Analysis</h1>

        <div className="card">
          <h3>User Sentiment Summary</h3>

          <ul>
            <li>Positive Feedback: 68%</li>
            <li>Neutral Feedback: 20%</li>
            <li>Negative Feedback: 12%</li>
          </ul>
        </div>

        <div className="table-card">
          <h3>Most Common Issues</h3>

          <table>
            <thead>
              <tr>
                <th>Issue</th>
                <th>Frequency</th>
                <th>Impact</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Long Responses</td>
                <td>42%</td>
                <td>Medium</td>
              </tr>

              <tr>
                <td>Hallucinated Facts</td>
                <td>31%</td>
                <td>High</td>
              </tr>

              <tr>
                <td>Lack of Examples</td>
                <td>27%</td>
                <td>Medium</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}