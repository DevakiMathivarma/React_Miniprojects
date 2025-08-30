import React from "react";
import "./ProfileCardproject.css";

// Using destructuring + default props
function ProfileCardproject({ name = "Guest User", age = "userage", city = "usercity" }) {
  return (
    <div className="profile-card">
      <h2>{name}</h2>
      <p>Age: {age}</p>
      <p>City: {city}</p>
    </div>
  );
}

export default ProfileCardproject;
