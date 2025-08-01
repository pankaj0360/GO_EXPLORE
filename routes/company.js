const express = require("express");
const router = express.Router();
const Company = require("../models/company");

router.get("/about", async (req, res) => {
  const company = await Company.findOne(); // Only one document expected
  res.render("company/about", { company });
});

module.exports = router;
