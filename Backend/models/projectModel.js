const db = require("../config/db");

// Get published projects for public website
async function getPublicProjects() {
  const [rows] = await db.query(`
    SELECT id, title, category, summary,
           image_url, project_url, featured
    FROM projects
    WHERE published = 1
    ORDER BY featured DESC, created_at DESC
  `);

  return rows;
}

// Get all projects for admin dashboard
async function getAllProjects() {
  const [rows] = await db.query(`
    SELECT *
    FROM projects
    ORDER BY created_at DESC
  `);

  return rows;
}

// Create project
async function createProject(project) {
  const [result] = await db.query(
    `
    INSERT INTO projects
    (title, category, summary, image_url,
     project_url, featured, published)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `,
    [
      project.title,
      project.category,
      project.summary,
      project.image_url,
      project.project_url,
      project.featured,
      project.published,
    ]
  );

  return result.insertId;
}

// Update project
async function updateProject(id, project) {
  const [result] = await db.query(
    `
    UPDATE projects
    SET title = ?,
        category = ?,
        summary = ?,
        image_url = ?,
        project_url = ?,
        featured = ?,
        published = ?
    WHERE id = ?
  `,
    [
      project.title,
      project.category,
      project.summary,
      project.image_url,
      project.project_url,
      project.featured,
      project.published,
      id,
    ]
  );

  return result.affectedRows;
}

// Delete project
async function deleteProject(id) {
  const [result] = await db.query("DELETE FROM projects WHERE id = ?", [id]);

  return result.affectedRows;
}

module.exports = {
  getPublicProjects,
  getAllProjects,
  createProject,
  updateProject,
  deleteProject,
};
