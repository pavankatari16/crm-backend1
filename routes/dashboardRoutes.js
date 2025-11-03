const express = require("express");
const Enquiry = require("../models/Enquiry");

const router = express.Router();

// 📊 Get all enquiries claimed by a specific counselor
router.get("/:counselorId", async (req, res) => {
  try {
    const { counselorId } = req.params;
    const enquiries = await Enquiry.findAll({ where: { counselorId } });

    res.json({
      count: enquiries.length,
      enquiries,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

