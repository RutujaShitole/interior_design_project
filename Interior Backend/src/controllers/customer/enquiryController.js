import db from "../../config/db.js";

// Submit a new contact enquiry // @route   POST /api/customer/enquiries // @access  Public
export const createEnquiry = async (req, res) => {
  const { name, email, phone, projectType, message } = req.body;

  if (!name || !email || !phone || !projectType || !message) {
    return res.status(400).json({ message: "Please fill all required fields" });
  }

  try {
    const result = await db.query(
      "INSERT INTO enquiries (name, email, phone, project_type, message) VALUES ($1, $2, $3, $4, $5) RETURNING *",
      [name, email, phone, projectType, message]
    );

    res.status(201).json({
      message: "Enquiry submitted successfully",
      enquiry: result.rows[0],
    });
  } catch (err) {
    res.status(500).json({ message: "Server error while submitting enquiry" });
  }
};
