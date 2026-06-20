import db from "../../config/db.js";

// Submit a new lead (Get Free Quote) // @route   POST /api/customer/leads // @access  Public
export const createLead = async (req, res) => {
  const {
    name,
    email,
    phone,
    city,
    designType,
    configuration,
    scope,
    budget,
    possessionMonth,
    possessionYear
  } = req.body;

  if (
    !name ||
    !email ||
    !phone ||
    !city ||
    !designType ||
    !configuration ||
    !scope ||
    !budget ||
    !possessionMonth ||
    !possessionYear
  ) {
    return res.status(400).json({ message: "Please fill all required fields" });
  }

  try {
    const result = await db.query(
      `INSERT INTO leads (
        name, 
        email, 
        phone, 
        city, 
        design_type, 
        configuration, 
        scope, 
        budget, 
        possession_month, 
        possession_year
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) RETURNING *`,
      [
        name,
        email,
        phone,
        city,
        designType,
        configuration,
        scope,
        budget,
        possessionMonth,
        possessionYear
      ]
    );

    res.status(201).json({
      message: "Lead submitted successfully",
      lead: result.rows[0],
    });
  } catch (err) {
    console.error("Error submitting lead:", err);
    res.status(500).json({ message: "Server error while submitting lead" });
  }
};
