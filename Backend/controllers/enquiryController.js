const Enquiry = require("../models/enquiryModel");
const { sendEnquiryNotification } = require("../services/emailService");

// CREATE ENQUIRY
async function create(req, res) {
  try {
    const { name, email, company = "", service = "", message } = req.body || {};

    if (!name || !email || !message) {
      return res.status(400).json({
        message: "Name, email, and message are required.",
      });
    }

    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (
      !validEmail.test(String(email).trim()) ||
      String(message).trim().length < 10
    ) {
      return res.status(400).json({
        message: "Enter a valid email and a message of at least 10 characters.",
      });
    }

    const enquiry = {
      name: String(name).trim(),
      email: String(email).trim().toLowerCase(),
      company: String(company).trim(),
      service: String(service).trim(),
      message: String(message).trim(),
    };

    // Save enquiry to database
    const enquiryId = await Enquiry.createEnquiry(enquiry);

    enquiry.id = enquiryId;

    // Send email notification
    try {
      await sendEnquiryNotification(enquiry);
    } catch (error) {
      console.error("SMTP notification failed:", error.message);
    }

    return res.status(201).json({
      message: "Thanks for reaching out. Your enquiry has been received.",
    });
  } catch (error) {
    console.error("Create enquiry error:", error);

    return res.status(500).json({
      message: "Unable to submit your enquiry.",
    });
  }
}

// GET ALL ENQUIRIES
async function list(req, res) {
  try {
    const enquiries = await Enquiry.getAllEnquiries();

    return res.json({ enquiries });
  } catch (error) {
    console.error("Get enquiries error:", error);

    return res.status(500).json({
      message: "Unable to retrieve enquiries.",
    });
  }
}

// UPDATE ENQUIRY STATUS
async function updateStatus(req, res) {
  try {
    const { status } = req.body || {};

    const allowedStatuses = ["new", "in_progress", "closed"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid status.",
      });
    }

    const affectedRows = await Enquiry.updateEnquiryStatus(
      req.params.id,
      status
    );

    if (!affectedRows) {
      return res.status(404).json({
        message: "Enquiry not found.",
      });
    }

    return res.json({
      message: "Enquiry status updated.",
    });
  } catch (error) {
    console.error("Update enquiry status error:", error);

    return res.status(500).json({
      message: "Unable to update enquiry status.",
    });
  }
}

module.exports = {
  create,
  list,
  updateStatus,
};
