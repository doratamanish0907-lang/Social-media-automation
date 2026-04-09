import React from "react";

function Dashboard() {
  return (
    <div style={{ padding: "40px" }}>

      {/* Main Title */}
      <h1 style={{ 
        fontSize: "36px",
        marginBottom: "10px"
      }}>
        Social Media Automation
      </h1>

      {/* Subtitle */}
      <h2 style={{ 
        color: "gray",
        marginBottom: "40px"
      }}>
        Dashboard
      </h2>

      {/* Cards */}
      <div style={{ display: "flex", gap: "25px" }}>

        <div style={{
          background: "#e2e8f0",
          padding: "25px",
          borderRadius: "10px",
          width: "220px",
          textAlign: "center"
        }}>
          <h3>Total Posts</h3>
          <p style={{ fontSize: "22px", fontWeight: "bold" }}>24</p>
        </div>

        <div style={{
          background: "#e2e8f0",
          padding: "25px",
          borderRadius: "10px",
          width: "220px",
          textAlign: "center"
        }}>
          <h3>Scheduled Posts</h3>
          <p style={{ fontSize: "22px", fontWeight: "bold" }}>8</p>
        </div>

        <div style={{
          background: "#e2e8f0",
          padding: "25px",
          borderRadius: "10px",
          width: "220px",
          textAlign: "center"
        }}>
          <h3>Total Engagement</h3>
          <p style={{ fontSize: "22px", fontWeight: "bold" }}>2340</p>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;