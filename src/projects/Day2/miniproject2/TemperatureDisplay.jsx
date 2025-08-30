import React from "react";
import "./TemperatureDisplay.css";

function TemperatureDisplay({ temperature }) {
  let status = "";

  if (temperature > 30) {
    status = "Hot";
  } else if (temperature < 15) {
    status = "Cold";
  } else {
    status = "Normal";
  }

  return (
    <div className={`temp-card ${status.toLowerCase()}`}>
      <h2>Temperature: {temperature}°C</h2>
      <p>Status: {status}</p>
    </div>
  );
}

export default TemperatureDisplay;
