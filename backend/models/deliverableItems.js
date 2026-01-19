const mongoose = require("mongoose");
const tools = require("../data/toolsReference.json");

const { hideVField } = require("../utils");

const deliverableItemSchema = mongoose.Schema(
  {
    itemType: {
      type: String,
      enum: tools.map((tool) => tool.itemType),
      required: true,
    },
    title: {
      type: String,
      trim: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      required: true,
    },
    data: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },
  },
  { timestamps: true }
);

hideVField(deliverableItemSchema);

const DeliverableItem = mongoose.model(
  "deliverableItems",
  deliverableItemSchema
);

module.exports = DeliverableItem;
