import React, { useState } from "react";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    interests: "",
  });

  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/Applicant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await res.json();
      if (res.ok) {
        setSuccessMessage("Registration successful!");
        setFormData({ name: "", email: "", phone: "", interests: "" });
      } else {
        setSuccessMessage("Registration failed. Please try again.");
        console.error(result);
      }
    } catch (err) {
      console.error("Error:", err);
      setSuccessMessage("Server error. Try again later.");
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Intern / Volunteer Registration</h2>

      <form onSubmit={handleSubmit} style={styles.form}>
        <label style={styles.label}>Full Name</label>
        <input
          style={styles.input}
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label style={styles.label}>Email</label>
        <input
          style={styles.input}
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <label style={styles.label}>Phone</label>
        <input
          style={styles.input}
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <label style={styles.label}>Interests</label>
        <textarea
          style={{ ...styles.input, height: "80px" }}
          name="interests"
          value={formData.interests}
          onChange={handleChange}
          required
        ></textarea>

        <button type="submit" style={styles.button}>
          Submit
        </button>
      </form>

      {successMessage && <p style={styles.message}>{successMessage}</p>}
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "500px",
    margin: "40px auto",
    padding: "30px",
    borderRadius: "12px",
    backgroundColor: "#f4f6f8",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    fontFamily: "Segoe UI, sans-serif",
  },
  heading: {
    textAlign: "center",
    marginBottom: "20px",
    color: "#2c3e50",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  label: {
    fontWeight: "bold",
    fontSize: "14px",
    color: "#34495e",
  },
  input: {
    padding: "10px",
    fontSize: "15px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    backgroundColor: "#fff",
  },
  button: {
    padding: "12px",
    backgroundColor: "#2980b9",
    color: "white",
    fontWeight: "bold",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  message: {
    marginTop: "15px",
    color: "#27ae60",
    textAlign: "center",
    fontWeight: "bold",
  },
};

export default Register;
