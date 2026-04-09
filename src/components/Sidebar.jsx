import React from "react";
import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div style={{
      width: "200px",
      height: "100vh",
      background: "#1e293b",
      color: "white",
      padding: "20px"
    }}>
      <h2>Automation</h2>

      <ul style={{listStyle:"none", padding:0}}>
        <li>
          <Link to="/" style={{color:"white"}}>Dashboard</Link>
        </li>

        <li>
          <Link to="/create" style={{color:"white"}}>Create Post</Link>
        </li>

        <li>
          <Link to="/schedule" style={{color:"white"}}>Scheduled Posts</Link>
        </li>

        <li>
          <Link to="/analytics" style={{color:"white"}}>Analytics</Link>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;