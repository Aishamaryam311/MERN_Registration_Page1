import React, { useEffect, useState } from "react";

const ViewApplicants = () => {
  const [applicants, setApplicants] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/Applicant")
      .then((res) => res.json())
      .then((data) => setApplicants(data))
      .catch((err) => console.error("Error fetching applicants:", err));
  }, []);

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>📋 Submitted Applicants</h2>
      {applicants.length === 0 ? (
        <p style={styles.noData}>No applicants found.</p>
      ) : (
        <table style={styles.table}>
          <thead>
            <tr style={styles.tableHeader}>
              <th style={styles.th}>Name</th>
              <th style={styles.th}>Email</th>
              <th style={styles.th}>Phone</th>
              <th style={styles.th}>Interests</th>
            </tr>
          </thead>
          <tbody>
            {applicants.map((applicant) => (
              <tr key={applicant._id} style={styles.row}>
                <td style={styles.td}>{applicant.name}</td>
                <td style={styles.td}>{applicant.email}</td>
                <td style={styles.td}>{applicant.phone}</td>
                <td style={styles.td}>{applicant.interests}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: "30px",
    fontFamily: "Segoe UI, sans-serif",
  },
  heading: {
    fontSize: "24px",
    marginBottom: "20px",
    color: "#2c3e50",
  },
  noData: {
    fontSize: "18px",
    color: "#888",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  },
  tableHeader: {
    backgroundColor: "#2980b9",
    color: "white",
  },
  th: {
    padding: "12px",
    textAlign: "left",
    borderBottom: "2px solid #ddd",
  },
  td: {
    padding: "10px",
    borderBottom: "1px solid #ddd",
  },
  row: {
    backgroundColor: "#f9f9f9",
  },
};

export default ViewApplicants;



// import React, { useEffect, useState } from "react";
// import axios from "axios";

// function ViewApplicants() {
//   const [applicants, setApplicants] = useState([]);

//   useEffect(() => {
//     axios.get("http://localhost:5000/api/applicants")
//       .then((response) => setApplicants(response.data))
//       .catch((error) => console.error("Error fetching applicants:", error));
//   }, []);

//   return (
//     <div>
//       <h2>Submitted Applicants</h2>
//       <ul>
//         {applicants.map((applicant) => (
//           <li key={applicant._id}>
//             {applicant.name} - {applicant.email} - {applicant.phone} - {applicant.interests}
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default ViewApplicants;
