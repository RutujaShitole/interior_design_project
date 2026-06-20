import db from "../../config/db.js";

// Get all leads // @route   GET /api/admin/leads // @access  Private (Admin Only)
export const getLeads = async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied. Admin privileges required." });
  }

  try {
    const result = await db.query("SELECT * FROM leads ORDER BY created_at DESC");
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching leads:", err);
    res.status(500).json({ message: "Server error while fetching leads" });
  }
};

// Update status of a lead // @route   PUT /api/admin/leads/:id/status // @access  Private (Admin Only)
export const updateLeadStatus = async (req, res) => {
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
      "UPDATE leads SET status = $1 WHERE id = $2 RETURNING *",
      [status, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Lead not found" });
    }

    res.json({
      message: "Lead status updated successfully",
      lead: result.rows[0],
    });
  } catch (err) {
    console.error("Error updating lead status:", err);
    res.status(500).json({ message: "Server error while updating lead status" });
  }
};

// Delete a lead permanently // @route   DELETE /api/admin/leads/:id // @access  Private (Admin Only)
export const deleteLead = async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied. Admin privileges required." });
  }

  const { id } = req.params;

  try {
    const result = await db.query(
      "DELETE FROM leads WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Lead not found" });
    }

    res.json({ message: "Lead deleted successfully" });
  } catch (err) {
    console.error("Error deleting lead:", err);
    res.status(500).json({ message: "Server error while deleting lead" });
  }
};
