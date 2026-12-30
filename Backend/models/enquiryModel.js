const db = require("../config/db");

// Create a new enquiry
async function createEnquiry(enquiry) {
  const [result] = await db.query(
    `INSERT INTO enquiries
     (name, email, company, service, message)
     VALUES (?, ?, ?, ?, ?)`,
    [
      enquiry.name,
      enquiry.email,
      enquiry.company,
      enquiry.service,
      enquiry.message,
    ]
  );

  return result.insertId;
}

// Get all enquiries
async function getAllEnquiries() {
  const [rows] = await db.query(
    `SELECT *
     FROM enquiries
     ORDER BY created_at DESC
     LIMIT 500`
  );

  return rows;
}

// Update enquiry status
async function updateEnquiryStatus(id, status) {
  const [result] = await db.query(
    "UPDATE enquiries SET status = ? WHERE id = ?",
    [status, id]
  );

  return result.affectedRows;
}

module.exports = {
  createEnquiry,
  getAllEnquiries,
  updateEnquiryStatus,
};
