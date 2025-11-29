// // import { Routes, Route } from "react-router-dom";
// // import AdminLayout from "./components/AdminLayout";
// // import Dashboard from "./pages/Dashboard";
// // import Conversations from "./pages/Conversations";
// // import Tickets from "./pages/Tickets";
// // import Settings from "./pages/Settings";
// // import ConversationDetail from "./pages/conversationDetail";

// // function App() {
// //   return (
// //     <AdminLayout>
// //       <Routes>
// //         <Route path="/" element={<Dashboard />} />
// //         <Route path="/conversations" element={<Conversations />} />
// //         <Route path="/tickets" element={<Tickets />} />
// //         <Route path="/settings" element={<Settings />} />
// //         <Route path="/conversations/:id" element={<ConversationDetail />} />
// //       </Routes>
// //     </AdminLayout>
// //   );
// // }

// // export default App;

// import { useState } from "react";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import jwtDecode from "jwt-decode";

// import Login from "./pages/Login";
// import Signup from "./pages/Signup";

// import AdminLayout from "./components/AdminLayout";
// import Dashboard from "./pages/Dashboard";
// import Conversations from "./pages/Conversations";
// import ConversationDetail from "./pages/ConversationDetail";
// import Tickets from "./pages/Tickets";
// import Settings from "./pages/Settings";

// import UserLayout from "./components/UserLayout";
// import UserDashboard from "./pages/UserDashboard";
// import UserProfile from "./pages/UserProfile";

// const API_BASE = "http://localhost:5000"; // 🔁 change if needed

// function App() {
//   const [auth, setAuth] = useState(() => {
//     const saved = localStorage.getItem("auth");
//     return saved ? JSON.parse(saved) : null;
//   });

//   const handleLogin = (token) => {
//     const decoded = jwtDecode(token);
//     const authData = {
//       token,
//       role: decoded.role,
//       email: decoded.email,
//     };
//     localStorage.setItem("auth", JSON.stringify(authData));
//     setAuth(authData);
//   };

//   const logout = () => {
//     localStorage.removeItem("auth");
//     setAuth(null);
//   };

//   // NOT LOGGED IN
//   if (!auth) {
//     return (
//       <BrowserRouter>
//         <Routes>
//           <Route
//             path="/"
//             element={<Login onLoginSuccess={handleLogin} apiBase={API_BASE} />}
//           />
//           <Route path="/signup" element={<Signup apiBase={API_BASE} />} />
//         </Routes>
//       </BrowserRouter>
//     );
//   }

//   // ADMIN
//   if (auth.role === "admin") {
//     return (
//       <BrowserRouter>
//         <AdminLayout email={auth.email} onLogout={logout}>
//           <Routes>
//             <Route path="/" element={<Dashboard />} />
//             <Route path="/conversations" element={<Conversations />} />
//             <Route path="/conversations/:id" element={<ConversationDetail />} />
//             <Route path="/tickets" element={<Tickets />} />
//             <Route path="/settings" element={<Settings />} />
//           </Routes>
//         </AdminLayout>
//       </BrowserRouter>
//     );
//   }

//   // USER
//   return (
//     <BrowserRouter>
//       <UserLayout email={auth.email} onLogout={logout}>
//         <Routes>
//           <Route path="/" element={<UserDashboard />} />
//           <Route path="/profile" element={<UserProfile />} />
//         </Routes>
//       </UserLayout>
//     </BrowserRouter>
//   );
// }

// export default App;

import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

// AUTH PAGES
import Login from "./pages/Login";
import Signup from "./pages/Signup";

// ADMIN PAGES
import AdminLayout from "./components/AdminLayout";
import Dashboard from "./pages/Dashboard";
import Conversations from "./pages/Conversations";
import ConversationDetail from "./pages/ConversationDetail";
import Tickets from "./pages/Tickets";
import Settings from "./pages/Settings";

// USER PAGES
import UserLayout from "./components/UserLayout";
import UserDashboard from "./pages/UserDashboard";
import UserProfile from "./pages/UserProfile";

const API_BASE = "http://localhost:5000"; // ✅ change if backend URL differs

function App() {
  const [auth, setAuth] = useState(() => {
    try {
      const savedAuth = localStorage.getItem("auth");
      const parsed = savedAuth ? JSON.parse(savedAuth) : null;
      console.log("App initialized, auth state:", parsed ? "authenticated" : "not authenticated");
      return parsed;
    } catch (error) {
      console.error("Error parsing auth from localStorage:", error);
      localStorage.removeItem("auth");
      return null;
    }
  });

  console.log("App rendering, auth:", auth ? `authenticated as ${auth.role}` : "not authenticated");

  // ✅ AFTER LOGIN
  const handleLogin = (token) => {
    try {
      const decoded = jwtDecode(token);

      const authData = {
        token,
        role: decoded.role,
        email: decoded.email,
      };

      localStorage.setItem("auth", JSON.stringify(authData));
      setAuth(authData);
    } catch (error) {
      console.error("Error decoding token:", error);
      alert("Login failed: Invalid token");
    }
  };

  // ✅ LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("auth");
    setAuth(null);
  };

  /* --------------------------------------
     🔐 NOT LOGGED IN
  ---------------------------------------*/
  if (!auth) {
    return (
      <Routes>
        <Route
          path="/"
          element={<Login onLoginSuccess={handleLogin} apiBase={API_BASE} />}
        />
        <Route path="/signup" element={<Signup apiBase={API_BASE} />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    );
  }

  /* --------------------------------------
     🛡 ADMIN ROUTES
  ---------------------------------------*/
  if (auth.role === "admin") {
    return (
      <AdminLayout email={auth.email} onLogout={handleLogout}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/conversations" element={<Conversations />} />
          <Route path="/conversations/:id" element={<ConversationDetail />} />
          <Route path="/tickets" element={<Tickets />} />
          <Route path="/settings" element={<Settings />} />
          {/* ✅ redirect unknown admin URLs */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </AdminLayout>
    );
  }

  /* --------------------------------------
     👤 USER ROUTES
  ---------------------------------------*/
  return (
    <UserLayout email={auth.email} onLogout={handleLogout}>
      <Routes>
        <Route path="/" element={<UserDashboard />} />
        <Route path="/profile" element={<UserProfile />} />
        {/* ✅ redirect unknown user URLs */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </UserLayout>
  );
}

export default App;
