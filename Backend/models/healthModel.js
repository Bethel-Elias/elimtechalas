const db = require("../config/db");

async function checkDatabaseConnection() {
  await db.query("SELECT 1");
  return true;
}

module.exports = {
  checkDatabaseConnection,
};
