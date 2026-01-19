const mongoose = require("mongoose");
const imageSchema = require("./schemas/image");

const { hideVField } = require("../utils");

const deliverableSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      required: true,
    },
    thumbnail: imageSchema,
    deliverableItems: {
      type: [mongoose.Schema.Types.ObjectId],
      ref: "deliverableItems",
    },
  },
  { timestamps: true }
);

hideVField(deliverableSchema);

const Deliverable = mongoose.model("deliverables", deliverableSchema);

module.exports = Deliverable;
