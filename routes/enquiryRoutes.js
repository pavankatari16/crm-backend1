const express = require("express");
const router = express.Router();
const enquiryController = require("../controllers/enquiryController");

console.log("DEBUG: enquiryRoutes.js loaded");

// Create new enquiry
router.post("/", enquiryController.createEnquiry);

// Get all enquiries
router.get("/", enquiryController.getAllEnquiries);

// Claim an enquiry
router.put("/:id/claim", enquiryController.claimEnquiry);

module.exports = router;

