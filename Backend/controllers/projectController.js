const Project = require("../models/projectModel");

// GET PUBLIC PROJECTS
async function listPublic(_req, res) {
  try {
    const projects = await Project.getPublicProjects();

    return res.json({ projects });
  } catch (error) {
    console.error("Get public projects error:", error);

    return res.status(500).json({
      message: "Unable to retrieve projects.",
    });
  }
}

// GET ALL PROJECTS (ADMIN)
async function listAdmin(_req, res) {
  try {
    const projects = await Project.getAllProjects();

    return res.json({ projects });
  } catch (error) {
    console.error("Get admin projects error:", error);

    return res.status(500).json({
      message: "Unable to retrieve projects.",
    });
  }
}

// CREATE PROJECT
async function create(req, res) {
  try {
    const {
      title,
      category,
      summary,
      image_url = "",
      project_url = "",
      featured = false,
      published = true,
    } = req.body || {};

    if (!title || !category || !summary) {
      return res.status(400).json({
        message: "Title, category, and summary are required.",
      });
    }

    const project = {
      title: String(title).trim(),
      category: String(category).trim(),
      summary: String(summary).trim(),
      image_url: String(image_url).trim(),
      project_url: String(project_url).trim(),
      featured: !!featured,
      published: !!published,
    };

    const id = await Project.createProject(project);

    return res.status(201).json({
      id,
      message: "Project created.",
    });
  } catch (error) {
    console.error("Create project error:", error);

    return res.status(500).json({
      message: "Unable to create project.",
    });
  }
}

// UPDATE PROJECT
async function update(req, res) {
  try {
    const {
      title,
      category,
      summary,
      image_url = "",
      project_url = "",
      featured = false,
      published = true,
    } = req.body || {};

    if (!title || !category || !summary) {
      return res.status(400).json({
        message: "Title, category, and summary are required.",
      });
    }

    const project = {
      title: String(title).trim(),
      category: String(category).trim(),
      summary: String(summary).trim(),
      image_url: String(image_url).trim(),
      project_url: String(project_url).trim(),
      featured: !!featured,
      published: !!published,
    };

    const affectedRows = await Project.updateProject(req.params.id, project);

    if (!affectedRows) {
      return res.status(404).json({
        message: "Project not found.",
      });
    }

    return res.json({
      message: "Project updated.",
    });
  } catch (error) {
    console.error("Update project error:", error);

    return res.status(500).json({
      message: "Unable to update project.",
    });
  }
}

// DELETE PROJECT
async function remove(req, res) {
  try {
    const affectedRows = await Project.deleteProject(req.params.id);

    if (!affectedRows) {
      return res.status(404).json({
        message: "Project not found.",
      });
    }

    return res.json({
      message: "Project deleted.",
    });
  } catch (error) {
    console.error("Delete project error:", error);

    return res.status(500).json({
      message: "Unable to delete project.",
    });
  }
}

module.exports = {
  listPublic,
  listAdmin,
  create,
  update,
  remove,
};
