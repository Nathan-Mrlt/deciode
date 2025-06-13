const mongoose = require("mongoose");

const { hideVField } = require("../utils");

const userSchema = mongoose.Schema(
  {
    firstname: {
      type: String,
      required: true,
      trim: true,
    },
    lastname: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      match: [/.+@.+\..+/, "Veuillez entrer une adresse email valide"],
    },
    passwordHash: {
      type: String,
      required: true,
    },
    token: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

hideVField(userSchema);

const User = mongoose.model("users", userSchema);

module.exports = User;
