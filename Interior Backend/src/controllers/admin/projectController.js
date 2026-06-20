import db from "../../config/db.js";

// 1. Get all projects
export const getProjects = async (req, res) => {
    try {
        const result = await db.query("SELECT * FROM projects ORDER BY created_at DESC");
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ message: "Server error while fetching projects." });
    }
};

// 2. Create a new project (Admin Only)
export const createProject = async (req, res) => {
    const { title, location, sqft, timeline, category, imageUrl, materials, description } = req.body;

    try {
        const result = await db.query(
            `INSERT INTO projects (title, location, sqft, timeline, category, image_url, materials, description) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
            [title, location, sqft, timeline, category, imageUrl, materials, description]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ message: "Server error while saving project." });
    }
};

// 3. Delete a project (Admin Only)
export const deleteProject = async (req, res) => {
    const { id } = req.params;
    try {
        await db.query("DELETE FROM projects WHERE id = $1", [id]);
        res.json({ message: "Project deleted successfully." });
    } catch (err) {
        res.status(500).json({ message: "Server error while deleting project." });
    }
};
