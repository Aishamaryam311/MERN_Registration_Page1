import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>🌟 Welcome to Our Internship Portal</h1>
      <p style={styles.subheading}>
        Register as an Intern or Volunteer and help make an impact.
      </p>

      <div style={styles.buttonContainer}>
        <Link to="/register" style={styles.link}>
          <button style={styles.button}>📝 Register Now</button>
        </Link>


        <Link to="/view" style={styles.link}>
          <button style={{ ...styles.button, backgroundColor: "#16a085" }}>
            📄 View Applicants
          </button>
        </Link>
      </div>
    </div>
  );
};

const styles = {
  container: {
    textAlign: "center",
    padding: "60px 20px",
    background: "linear-gradient(to right, #e0f7fa, #f0f4c3)",
    minHeight: "100vh",
    fontFamily: "Segoe UI, sans-serif",
  },
  heading: {
    fontSize: "36px",
    color: "#2c3e50",
    marginBottom: "20px",
  },
  subheading: {
    fontSize: "18px",
    color: "#34495e",
    marginBottom: "40px",
  },
  buttonContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap",
  },
  button: {
    padding: "14px 30px",
    fontSize: "16px",
    backgroundColor: "#2980b9",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "0.3s ease",
  },
  link: {
    textDecoration: "none",
  },
};

export default Home;
