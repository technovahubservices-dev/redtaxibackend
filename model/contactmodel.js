const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  contactNo: {
    type: String,
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model("Contact", contactSchema);