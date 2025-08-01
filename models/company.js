const mongoose = require("mongoose");

const companySchema = new mongoose.Schema({
  about: String,
  mission: String,
  stats: [
    {
      label: String,
      value: String
    }
  ],
  team: [
    {
      name: String,
      role: String,
      image: String
    }
  ],
  contact: {
    email: String,
    phone: String,
    address: String
  }
});

module.exports = mongoose.model("Company", companySchema);
