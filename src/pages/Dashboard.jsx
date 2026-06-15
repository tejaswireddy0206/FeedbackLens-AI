import Sidebar from "../components/Sidebar";
import KPICards from "../components/KPICards";
import FeedbackChart from "../components/FeedbackChart";
import FeedbackTable from "../components/FeedbackTable";

export default function Dashboard() {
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
        <h1>📊 FeedbackLens AI Dashboard</h1>

        <p>
          Analyze User Feedback Trends to Improve
          Generative AI Response Quality
        </p>

        <KPICards />

        <div style={{ marginTop: "20px" }}>
          <FeedbackChart />
        </div>

        <div style={{ marginTop: "20px" }}>
          <FeedbackTable />
        </div>
      </div>
    </div>
  );
}