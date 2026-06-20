import db from "../../config/db.js";

// @desc    Get all enquiries // @route   GET /api/admin/enquiries // @access  Private (Admin Only)
export const getEnquiries = async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied. Admin privileges required." });
  }

  try {
    const result = await db.query("SELECT * FROM enquiries ORDER BY created_at DESC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: "Server error while fetching enquiries" });
  }
};

// Update status of an enquiry // @route   PUT /api/admin/enquiries/:id/status // @access  Private (Admin Only)
export const updateEnquiryStatus = async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied. Admin privileges required." });
  }

  const { status } = req.body;
  const { id } = req.params;

  const validStatuses = ["Pending", "Reviewed", "Approved"];
  if (!status || !validStatuses.includes(status)) {
    return res.status(400).json({ message: `Status must be one of: ${validStatuses.join(", ")}` });
  }

  try {
    const result = await db.query(
      "UPDATE enquiries SET status = $1 WHERE id = $2 RETURNING *",
      [status, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Enquiry not found" });
    }

    res.json({
      message: "Enquiry status updated successfully",
      enquiry: result.rows[0],
    });
  } catch (err) {
    res.status(500).json({ message: "Server error while updating enquiry status" });
  }
};

// Delete an enquiry permanently // @route   DELETE /api/admin/enquiries/:id // @access  Private (Admin Only)
export const deleteEnquiry = async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied. Admin privileges required." });
  }

  const { id } = req.params;

  try {
    const result = await db.query(
      "DELETE FROM enquiries WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Enquiry not found" });
    }

    res.json({ message: "Enquiry deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error while deleting enquiry" });
  }
};
