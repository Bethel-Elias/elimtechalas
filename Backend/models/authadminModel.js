const db = require("../config/db");

async function findAdminByEmail(email) {
  const [rows] = await db.query(
    `SELECT id, name, email, password_hash
     FROM admins
     WHERE email = ?
     LIMIT 1`,
    [email]
  );

  return rows[0] || null;
}

async function findAdminById(id) {
  const [rows] = await db.query(
    `SELECT id, name, email
     FROM admins
     WHERE id = ?
     LIMIT 1`,
    [id]
  );

  return rows[0] || null;
}

module.exports = {
  findAdminByEmail,
  findAdminById,
};
