import React, { Component } from "react";

class ClickCounter extends Component {
  // initialize state
  constructor(props) {
    super(props);
    this.state = {
      count: 0
    };
  }

  // method to handle button click
  incrementCounter = () => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div style={styles.container}>
        <h2 style={styles.text}>Click Counter</h2>
        <p style={styles.text}>You clicked: {this.state.count} times</p>
        <button style={styles.button} onClick={this.incrementCounter}>
          Click Me
        </button>
      </div>
    );
  }
}

// Inline styles for simplicity
const styles = {
  container: {
    textAlign: "center",
    margin: "30px",
    padding: "20px",
    border: "2px solid #ccc",
    borderRadius: "10px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
  },
  text: {
    fontSize: "20px",
    margin: "10px 0"
  },
  button: {
    padding: "10px 20px",
    fontSize: "16px",
    backgroundColor: "#4caf50",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  }
};

export default ClickCounter;
