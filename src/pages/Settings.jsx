import Sidebar from "../components/Sidebar";

export default function Settings() {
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
        <h1>⚙️ Settings</h1>

        <div className="settings-card">
          <h3>AI Configuration</h3>

          <label>
            Response Length
          </label>

          <br />

          <select>
            <option>Short</option>
            <option>Medium</option>
            <option>Long</option>
          </select>

          <br /><br />

          <label>
            Creativity Level
          </label>

          <br />

          <input type="range" />

          <br /><br />

          <label>
            Enable Fact Checking
          </label>

          <input
            type="checkbox"
            defaultChecked
          />

          <br /><br />

          <button>
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
}