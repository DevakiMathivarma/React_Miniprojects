import React from "react";

function Greeting(props) {
  const style = {
    backgroundColor: "#f0db4f",
    color: "#333",
    padding: "20px",
    borderRadius: "8px",
    textAlign: "center",
    fontSize: "22px",
    fontWeight: "600",
    margin: "20px auto",
    maxWidth: "300px"
  };

  return (
    <div style={style}>
      Hello, {props.name}!
    </div>
  );
}

export default Greeting;
