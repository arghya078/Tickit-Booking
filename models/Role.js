const mongoose = require("mongoose");

const roleSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      enum: ["User", "Admin"], // Only these two roles
      unique: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Role", roleSchema);
