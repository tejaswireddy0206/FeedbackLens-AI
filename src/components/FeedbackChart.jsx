import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
} from "recharts";

const trendData = [
  { week: "W1", feedback: 100 },
  { week: "W2", feedback: 150 },
  { week: "W3", feedback: 220 },
  { week: "W4", feedback: 300 },
];

const pieData = [
  { name: "Positive", value: 68 },
  { name: "Neutral", value: 20 },
  { name: "Negative", value: 12 },
];

export default function FeedbackChart() {
  return (
    <div
      style={{
        display: "flex",
        gap: "40px",
        background: "white",
        padding: "20px",
        borderRadius: "10px",
      }}
    >
      <div>
        <h3>Feedback Trends</h3>

        <LineChart width={400} height={250} data={trendData}>
          <XAxis dataKey="week" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="feedback" />
        </LineChart>
      </div>

      <div>
        <h3>Sentiment Analysis</h3>

        <PieChart width={300} height={250}>
          <Pie
            data={pieData}
            dataKey="value"
            outerRadius={80}
          />
        </PieChart>
      </div>
    </div>
  );
}
