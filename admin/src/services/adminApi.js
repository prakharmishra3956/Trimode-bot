const API_BASE = "http://localhost:3000";

// 🔁 DEMO TOGGLE
const DEMO_MODE = true;

// --------------------
// MOCK DATA
// --------------------
const mockConversations = [
  {
    _id: "conv1",
    user: "Raj Verma",
    lastMessage: "Router not working",
    status: "open",
  },
];

const mockTickets = [
  {
    _id: "t1",
    issue: "Payment failed",
    priority: "high",
  },
];

const mockAnalytics = {
  totalConversations: 128,
  escalated: 20,
  resolved: 90,
};

// --------------------
// CONVERSATIONS
// --------------------
export async function getConversations(token) {
  if (DEMO_MODE) return Promise.resolve(mockConversations);

  const res = await fetch(`${API_BASE}/admin/conversations`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Failed to fetch conversations");
  return res.json();
}

// --------------------
// TICKETS
// --------------------
export async function getTickets(token) {
  if (DEMO_MODE) return Promise.resolve(mockTickets);

  const res = await fetch(`${API_BASE}/admin/tickets`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Failed to fetch tickets");
  return res.json();
}

// --------------------
// ANALYTICS
// --------------------
export async function getAnalytics(token) {
  if (DEMO_MODE) return Promise.resolve(mockAnalytics);

  const res = await fetch(`${API_BASE}/admin/analytics`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Failed to fetch analytics");
  return res.json();
}
