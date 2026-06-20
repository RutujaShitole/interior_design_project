import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import db from "../../config/db.js";
import dotenv from "dotenv";

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || "super_secret_elarc_jwt_key_2026";

// Authenticate user & get token // @route   POST /api/auth/login // @access  Public
export const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Please enter all fields" });
  }

  try {
    const userResult = await db.query(
      "SELECT * FROM users WHERE email = $1",
      [email.toLowerCase().trim()]
    );
    if (userResult.rows.length === 0) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const user = userResult.rows[0];

    // Restrict login to admin role only
    if (user.role !== "admin") {
      return res.status(403).json({ message: "Access denied: Admin role required" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const payload = { id: user.id, email: user.email, role: user.role };

    jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" }, (err, token) => {
      if (err) {
        return res.status(500).json({ message: "Token generation failed" });
      }
      res.json({
        token,
        user: { id: user.id, name: user.name, email: user.email, role: user.role },
      });
    });
  } catch (err) {
    res.status(500).json({ message: "Server error during login" });
  }
};

// Get current authenticated user // @route   GET /api/auth/me // @access  Private
export const getMe = async (req, res) => {
  try {
    const userResult = await db.query(
      "SELECT id, name, email, role, created_at FROM users WHERE id = $1",
      [req.user.id]
    );
    if (userResult.rows.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(userResult.rows[0]);
  } catch (err) {
    res.status(500).json({ message: "Server error fetching user" });
  }
};

export default { login, getMe };
