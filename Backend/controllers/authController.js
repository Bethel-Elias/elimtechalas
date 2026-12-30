const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Admin = require("../models/authadminModel");

async function login(req, res) {
  try {
    const { email, password } = req.body || {};

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required.",
      });
    }

    const normalizedEmail = String(email).trim().toLowerCase();

    // Find administrator
    const admin = await Admin.findAdminByEmail(normalizedEmail);

    if (!admin) {
      return res.status(401).json({
        message: "Incorrect email or password.",
      });
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(
      String(password),
      admin.password_hash
    );

    if (!isValidPassword) {
      return res.status(401).json({
        message: "Incorrect email or password.",
      });
    }

    // Validate JWT secret
    if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
      return res.status(500).json({
        message: "JWT_SECRET must contain at least 32 characters.",
      });
    }

    // Generate token
    const token = jwt.sign(
      {
        id: admin.id,
        name: admin.name,
        email: admin.email,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRES_IN || "8h",
      }
    );

    return res.json({
      token,
      admin: {
        id: admin.id,
        name: admin.name,
        email: admin.email,
      },
    });
  } catch (error) {
    console.error("Admin login error:", error);

    return res.status(500).json({
      message: "Internal server error during login.",
    });
  }
}

async function me(req, res) {
  try {
    const admin = await Admin.findAdminById(req.admin.id);

    if (!admin) {
      return res.status(404).json({
        message: "Administrator not found.",
      });
    }

    return res.json({ admin });
  } catch (error) {
    console.error("Get admin profile error:", error);

    return res.status(500).json({
      message: "Unable to retrieve administrator profile.",
    });
  }
}

module.exports = {
  login,
  me,
};
