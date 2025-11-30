import { Routes, Route } from "react-router-dom";

import AdminLayout from "./components/AdminLayout";
import Dashboard from "./pages/Dashboard";
import Conversations from "./pages/Conversations";
import ConversationDetail from "./pages/ConversationDetail";
import Tickets from "./pages/Tickets";
import Settings from "./pages/Settings";

function App() {
  // ✅ DEMO MODE: auto admin
  const auth = {
    role: "admin",
    email: "admin@trimode.demo",
  };

  return (
    <AdminLayout email={auth.email} onLogout={() => {}}>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/conversations" element={<Conversations />} />
        <Route path="/conversations/:id" element={<ConversationDetail />} />
        <Route path="/tickets" element={<Tickets />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </AdminLayout>
  );
}

export default App;
