import { useState } from "react";
import AddTenant from "./AddTenant";
import Login from "./Login.js";
import Signup from "./Signup.js";
import "./App.css";

function App() {
  const [page, setPage] = useState("login");
  const [loggedIn, setLoggedIn] = useState(false);

  //  Show login / signup first
  if (!loggedIn) {
    if (page === "login")
      return (
        <Login
          onLogin={() => setLoggedIn(true)}
          goToSignup={() => setPage("signup")}
        />
      );

    if (page === "signup")
      return (
        <Signup
          goToLogin={() => setPage("login")}
          onSignupComplete={() => setLoggedIn(true)}
        />
      );
  }

  //  After login, show dashboard
  const rooms = [
    { room: "101", beds: ["occupied", "vacant", "vacant"] },
    { room: "102", beds: ["occupied", "occupied", "vacant"] },
    { room: "103", beds: ["vacant", "vacant", "vacant"] },
  ];

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>PG Management Dashboard</h2>

      {/* Dashboard Cards */}
      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        <div
          style={{
            padding: "15px",
            background: "#e3f2fd",
            borderRadius: "10px",
          }}
        >
          <h3>Total Beds</h3>
          <p>20</p>
        </div>

        <div
          style={{
            padding: "15px",
            background: "#e8f5e9",
            borderRadius: "10px",
          }}
        >
          <h3>Occupied</h3>
          <p>12</p>
        </div>

        <div
          style={{
            padding: "15px",
            background: "#fff3e0",
            borderRadius: "10px",
          }}
        >
          <h3>Vacant</h3>
          <p>8</p>
        </div>

        <div
          style={{
            padding: "15px",
            background: "#ffebee",
            borderRadius: "10px",
          }}
        >
          <h3>Overdue Rents</h3>
          <p>3</p>
        </div>
      </div>

      {/* Rooms Section */}
      <h3 style={{ marginTop: "30px" }}>Rooms & Beds</h3>

      {rooms.map((room, index) => (
        <div key={index} style={{ marginBottom: "15px" }}>
          <strong>Room {room.room}</strong>

          <div style={{ display: "flex", gap: "10px", marginTop: "5px" }}>
            {room.beds.map((status, i) => (
              <div
                key={i}
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "8px",
                  background: status === "occupied" ? "#ef5350" : "#66bb6a",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "white",
                  fontSize: "12px",
                }}
              >
                {i + 1}
              </div>
            ))}
          </div>
        </div>
      ))}

      <hr />

      <AddTenant />
    </div>
  );
}

export default App;
