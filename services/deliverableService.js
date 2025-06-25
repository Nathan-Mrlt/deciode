const {
  DeliverableRepository,
  CloudinaryRepository,
} = require("../repositories");
const mongoose = require("mongoose");
const fs = require("fs");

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

    const { _id } = await DeliverableRepository.create(deliverableData);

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

    const deliverable = await DeliverableRepository.findOne(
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
    const deliverables = await DeliverableRepository.findMany(createdBy);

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

    const deliverable = await DeliverableRepository.updateItems(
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

  async updateThumbnail(deliverableId, createdBy, file) {
    if (!mongoose.Types.ObjectId.isValid(deliverableId)) {
      const error = new Error(
        `deliverableId ${deliverableId} is not a valid id`
      );
      error.code = 400;
      throw error;
    }

    const deliverable = await DeliverableRepository.findOne(
      deliverableId,
      createdBy
    );

    if (!deliverable) {
      const error = new Error("deliverable not found");
      error.code = 404;
      throw error;
    }

    const thumbnailPath = `./tmp/${file.name}`;

    const resultMove = await file.mv(thumbnailPath);

    if (resultMove) throw new Error(resultMove);

    if (deliverable.thumbnail)
      await CloudinaryRepository.deletePicture(deliverable.thumbnail.id);

    const thumbnailUploaded = await CloudinaryRepository.uploadPicture(
      thumbnailPath
    );
    fs.unlinkSync(thumbnailPath);

    const { secure_url, width, height, format, public_id } = thumbnailUploaded;
    const thumbnail = { url: secure_url, width, height, format, id: public_id };

    await DeliverableRepository.updateThumbnail(
      deliverableId,
      createdBy,
      thumbnail
    );

    return thumbnail;
  }

  async renameDeliverable(deliverableId, createdBy, newName) {
    if (!mongoose.Types.ObjectId.isValid(deliverableId)) {
      const error = new Error(
        `deliverableId ${deliverableId} is not a valid id`
      );
      error.code = 400;
      throw error;
    }

    const deliverable = await DeliverableRepository.rename(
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

  async deleteThumbnail(deliverableId, createdBy) {
    if (!mongoose.Types.ObjectId.isValid(deliverableId)) {
      const error = new Error(
        `deliverableId ${deliverableId} is not a valid id`
      );
      error.code = 400;
      throw error;
    }

    const deliverable = await DeliverableRepository.findOne(
      deliverableId,
      createdBy
    );

    if (!deliverable) {
      const error = new Error("deliverable not found");
      error.code = 404;
      throw error;
    }

    if (!deliverable.thumbnail) {
      const error = new Error("thumbnbail not found");
      error.code = 404;
      throw error;
    }

    await CloudinaryRepository.deletePicture(deliverable.thumbnail.id);

    await DeliverableRepository.deleteThumbnail(deliverableId, createdBy);
  }

  async deleteDeliverable(deliverableId, createdBy) {
    if (!mongoose.Types.ObjectId.isValid(deliverableId)) {
      const error = new Error(
        `deliverableId ${deliverableId} is not a valid id`
      );
      error.code = 400;
      throw error;
    }

    const deliverable = await DeliverableRepository.findOne(
      deliverableId,
      createdBy
    );

    if (!deliverable) {
      const error = new Error("deliverable not found");
      error.code = 404;
      throw error;
    }

    return await DeliverableRepository.delete(deliverable);
  }
}

module.exports = new DeliverableService();
