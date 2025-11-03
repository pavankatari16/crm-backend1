const Enquiry = require("../models/Enquiry");

// 📥 Create a new enquiry
exports.createEnquiry = async (req, res) => {
  try {
    const { name, email, courseInterest } = req.body;
    const enquiry = await Enquiry.create({ name, email, courseInterest });
    res.status(201).json({ message: "Enquiry added successfully", enquiry });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 📋 Get all enquiries
exports.getAllEnquiries = async (req, res) => {
  try {
    const enquiries = await Enquiry.findAll();
    res.json(enquiries);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 📌 Claim an enquiry (mark claimed by counselor)
exports.claimEnquiry = async (req, res) => {
  try {
    const { id } = req.params;
    const { counselorId } = req.body;

    const enquiry = await Enquiry.findByPk(id);
    if (!enquiry) return res.status(404).json({ message: "Enquiry not found" });

    enquiry.claimed = true;
    enquiry.counselorId = counselorId;
    await enquiry.save();

    res.json({ message: "Enquiry claimed successfully", enquiry });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
