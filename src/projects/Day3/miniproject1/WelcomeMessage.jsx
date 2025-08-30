import React from "react";

function WelcomeMessage() {
  // Inline styling
  const messageStyle = {
    backgroundColor: "#ffe066",
    color: "#333",
    padding: "20px",
    borderRadius: "10px",
    textAlign: "center",
    fontSize: "24px",
    fontWeight: "bold",
    margin: "40px auto",
    width: "fit-content",
    boxShadow: "0 4px 12px rgba(0,0,0,0.15)"
  };

  return (
    <div style={messageStyle}>
      Welcome to React Learning!
    </div>
  );
}

export default WelcomeMessage;
