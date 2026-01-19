const { Deliverable, DeliverableItem } = require("../models");

class DeliverableRepository {
  async create(deliverableData) {
    const newDeliverable = new Deliverable(deliverableData);
    return await newDeliverable.save();
  }

  async findOne(deliverableId, createdBy) {
    return await Deliverable.findOne({ _id: deliverableId, createdBy })
      .populate({ path: "deliverableItems", select: ["itemType"] })
      .select("-createdAt -createdBy -updatedAt");
  }

  async findMany(createdBy) {
    return await Deliverable.find({ createdBy })
      .populate({ path: "createdBy", select: ["firstname", "lastname"] })
      .select("-deliverableItems");
  }

  async updateItems(deliverableId, createdBy, deliverableItems) {
    return await Deliverable.findOneAndUpdate(
      { _id: deliverableId, createdBy },
      { deliverableItems },
      { new: true }
    );
  }

  async updateThumbnail(deliverableId, createdBy, thumbnail) {
    return await Deliverable.findOneAndUpdate(
      { _id: deliverableId, createdBy },
      { thumbnail },
      { new: true }
    );
  }

  async rename(deliverableId, createdBy, newName) {
    return await Deliverable.findOneAndUpdate(
      {
        _id: deliverableId,
        createdBy,
      },
      { name: newName },
      { new: true }
    );
  }

  async deleteThumbnail(deliverableId, createdBy) {
    return await Deliverable.findOneAndUpdate(
      { _id: deliverableId, createdBy },
      { $unset: { thumbnail: "" } },
      { new: true }
    );
  }

  async delete(deliverable) {
    const { deliverableItems } = deliverable;
    await DeliverableItem.deleteMany({ _id: { $in: deliverableItems } });

    return await deliverable.deleteOne();
  }
}

module.exports = new DeliverableRepository();
