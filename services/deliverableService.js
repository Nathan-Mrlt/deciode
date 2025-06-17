const { deliverableRepository } = require("../repositories");
const mongoose = require("mongoose");

class DeliverableService {
  async createDeliverable(userId, name, template) {
    if (template !== "custom") {
      const error = new Error(`Template ${template} is not valid`);
      error.code = 400;
      throw error;
    }

    const deliverableData = {
      name,
      createdBy: userId,
      deliverableItems: [],
    };

    const { _id } = await deliverableRepository.create(deliverableData);

    return _id;
  }

  async findDeliverable(deliverableId, createdBy) {
    if (!mongoose.Types.ObjectId.isValid(deliverableId)) {
      const error = new Error(
        `deliverableId ${deliverableId} is not a valid id`
      );
      error.code = 400;
      throw error;
    }

    const deliverable = await deliverableRepository.findOne(
      deliverableId,
      createdBy
    );

    if (!deliverable) {
      const error = new Error("deliverable not found");
      error.code = 404;
      throw error;
    }

    return deliverable;
  }

  async findDeliverables(createdBy) {
    const deliverables = await deliverableRepository.findMany(createdBy);

    return deliverables;
  }

  async updateDeliverableItems(deliverableId, createdBy, deliverableItems) {
    if (!mongoose.Types.ObjectId.isValid(deliverableId)) {
      const error = new Error(
        `deliverableId ${deliverableId} is not a valid id`
      );
      error.code = 400;
      throw error;
    }

    const deliverable = await deliverableRepository.updateItems(
      deliverableId,
      createdBy,
      deliverableItems
    );

    if (!deliverable) {
      const error = new Error("deliverable not found");
      error.code = 404;
      throw error;
    }

    return deliverable;
  }

  async renameDeliverable(deliverableId, createdBy, newName) {
    if (!mongoose.Types.ObjectId.isValid(deliverableId)) {
      const error = new Error(
        `deliverableId ${deliverableId} is not a valid id`
      );
      error.code = 400;
      throw error;
    }

    const deliverable = await deliverableRepository.rename(
      deliverableId,
      createdBy,
      newName
    );

    if (!deliverable) {
      const error = new Error("deliverable not found");
      error.code = 404;
      throw error;
    }

    return deliverable.name;
  }

  async deleteDeliverable(deliverableId, createdBy) {
    if (!mongoose.Types.ObjectId.isValid(deliverableId)) {
      const error = new Error(
        `deliverableId ${deliverableId} is not a valid id`
      );
      error.code = 400;
      throw error;
    }

    const deliverable = await deliverableRepository.findOne(
      deliverableId,
      createdBy
    );

    if (!deliverable) {
      const error = new Error("deliverable not found");
      error.code = 404;
      throw error;
    }

    return await deliverableRepository.delete(deliverable);
  }
}

module.exports = new DeliverableService();
