require("dotenv").config();
const express = require("express");
const cors = require("cors");

const {testConnection} = require("./config/db");
// const {verifyEmailConnection} = require("./utils/email");

const router = require("./routes")


const app = express();

app.use(cors());
app.use(express.json());

app.use(router);

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Simulator Workshop API is running",
  });
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, async () => {
  console.log(`Server running on port ${PORT}`);
//   verifyEmailConnection();
  await testConnection();
});

module.exports = app;