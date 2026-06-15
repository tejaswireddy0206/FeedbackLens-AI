import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import FeedbackAnalysis from "./pages/FeedbackAnalysis";
import AIInsights from "./pages/AIInsights";
import Settings from "./pages/Settings";
import LiveAnalysis from "./pages/LiveAnalysis";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Dashboard />}
        />

        <Route
          path="/feedback"
          element={<FeedbackAnalysis />}
        />

        <Route
          path="/insights"
          element={<AIInsights />}
        />
        <Route
  path="/live-analysis"
  element={<LiveAnalysis />}
/>

        <Route
          path="/settings"
          element={<Settings />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;