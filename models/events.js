const mongoose = require("mongoose");

const { hideVField } = require("../utils");

const eventSchema = mongoose.Schema(
  {
    deliverable: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "deliverables",
      required: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    interest: {
      type: String,
      enum: ["normal", "important", "critical"],
      required: true,
    },
  },
  { timestamps: true }
);

hideVField(eventSchema);

const Event = mongoose.model("events", eventSchema);

module.exports = Event;
