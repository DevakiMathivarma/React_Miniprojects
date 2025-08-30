import React from "react";
import "./ProfileCard.css";

function ProfileCard(props) {
  // Inline style example
  const inlineStyle = {
    backgroundColor: "#f5f5f5",
    borderRadius: "12px",
    padding: "20px",
    width: "250px",
    textAlign: "center",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    margin: "20px auto"
  };

  return (
    <div style={inlineStyle}>
      <h2 className="profile-name">{props.name}</h2>
      <p className="profile-age">Age: {props.age}</p>
      <p className="profile-location">Location: {props.location}</p>
    </div>
  );
}

export default ProfileCard;
