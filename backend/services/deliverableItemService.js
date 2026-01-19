const mongoose = require("mongoose");
const {
  DeliverableItemRepository,
  DeliverableRepository,
  CloudinaryRepository,
} = require("../repositories");
const fs = require("fs");

const tools = require("../data/toolsReference.json");
const deliverableItemRepository = require("../repositories/deliverableItemRepository");

class DeliverableItemService {
  async findItem(deliverableItemId, deliverableId, createdBy) {
    if (!mongoose.Types.ObjectId.isValid(deliverableId)) {
      const error = new Error(
        `deliverableId ${deliverableId} is not a valid id`
      );
      error.code = 400;
      throw error;
    }

    if (!mongoose.Types.ObjectId.isValid(deliverableItemId)) {
      const error = new Error(
        `deliverableItemId ${deliverableItemId} is not a valid id`
      );
      error.code = 400;
      throw error;
    }

    const deliverableItem = await DeliverableItemRepository.findOne(
      deliverableItemId,
      createdBy
    );

    if (!deliverableItem) {
      const error = new Error(`deliverableItem not found`);
      error.code = 404;
      throw error;
    }

    return deliverableItem;
  }

  async addItem(itemType, deliverableId, userId) {
    if (!mongoose.Types.ObjectId.isValid(deliverableId)) {
      const error = new Error(
        `deliverableId ${deliverableId} is not a valid id`
      );
      error.code = 400;
      throw error;
    }

    if (!tools.some((tool) => tool.itemType === itemType)) {
      const error = new Error(`itemType ${itemType} is not a valid type`);
      error.code = 400;
      throw error;
    }

    const deliverable = await DeliverableRepository.findOne(
      deliverableId,
      userId
    );

    if (!deliverable) {
      const error = new Error("deliverable not found");
      error.code = 404;
      throw error;
    }

    const { title, initialValue } = tools.find(
      (tool) => tool.itemType === itemType
    );

    const deliverableItem = await deliverableItemRepository.create(
      itemType,
      title,
      userId,
      initialValue,
      deliverableId
    );

    return { _id: deliverableItem._id, itemType: deliverableItem.itemType };
  }

  async updateItem(deliverableItemId, deliverableId, createdBy, itemData) {
    if (!mongoose.Types.ObjectId.isValid(deliverableId)) {
      const error = new Error(
        `deliverableId ${deliverableId} is not a valid id`
      );
      error.code = 400;
      throw error;
    }

    if (!mongoose.Types.ObjectId.isValid(deliverableItemId)) {
      const error = new Error(
        `deliverableItemId ${deliverableItemId} is not a valid id`
      );
      error.code = 400;
      throw error;
    }

    const deliverableItemUpdated = await DeliverableItemRepository.update(
      deliverableItemId,
      createdBy,
      itemData
    );

    if (!deliverableItemUpdated) {
      const error = new Error("deliverableItem not found");
      error.code = 404;
      throw error;
    }
  }

  async updatePicture(deliverableItemId, deliverableId, createdBy, picture) {
    if (!mongoose.Types.ObjectId.isValid(deliverableId)) {
      const error = new Error(
        `deliverableId ${deliverableId} is not a valid id`
      );
      error.code = 400;
      throw error;
    }

    if (!mongoose.Types.ObjectId.isValid(deliverableItemId)) {
      const error = new Error(
        `deliverableItemId ${deliverableItemId} is not a valid id`
      );
      error.code = 400;
      throw error;
    }

    // 1. Chercher si l'item existe et s'il y a une photo
    const deliverableItem = await DeliverableItemRepository.findOne(
      deliverableItemId,
      createdBy
    );

    if (!deliverableItem) {
      const error = new Error("deliverableItem not found");
      error.code = 404;
      throw error;
    }

    const picturePath = `./tmp/${picture.name}`;
    const resultMove = await picture.mv(picturePath);

    if (resultMove) {
      throw new Error(resultMove);
    }

    // 2. Supprimer la photo s'il y en a une
    if (deliverableItem.data.picture) {
      await CloudinaryRepository.deletePicture(deliverableItem.data.picture.id);
    }

    // 3. Uploader la photo
    const resultCloudinary = await CloudinaryRepository.uploadPicture(
      picturePath
    );

    fs.unlinkSync(picturePath);

    const { secure_url, width, height, format, public_id } = resultCloudinary;
    const pictureUploaded = {
      url: secure_url,
      width,
      height,
      format,
      id: public_id,
    };

    // 4. sauvegarder la photo
    await DeliverableItemRepository.updatePicture(
      deliverableItemId,
      createdBy,
      pictureUploaded
    );

    return pictureUploaded;
  }

  async toggleTitleDisplay(deliverableItemId, deliverableId, createdBy) {
    if (!mongoose.Types.ObjectId.isValid(deliverableId)) {
      const error = new Error(
        `deliverableId ${deliverableId} is not a valid id`
      );
      error.code = 400;
      throw error;
    }

    if (!mongoose.Types.ObjectId.isValid(deliverableItemId)) {
      const error = new Error(
        `deliverableItemId ${deliverableItemId} is not a valid id`
      );
      error.code = 400;
      throw error;
    }

    const deliverableItemUpdated =
      await DeliverableItemRepository.toggleTitleDisplay(
        deliverableItemId,
        createdBy
      );

    if (!deliverableItemUpdated) {
      const error = new Error("deliverableItem not found");
      error.code = 404;
      throw error;
    }
  }

  async renameItem(deliverableItemId, deliverableId, createdBy, title) {
    if (!mongoose.Types.ObjectId.isValid(deliverableId)) {
      const error = new Error(
        `deliverableId ${deliverableId} is not a valid id`
      );
      error.code = 400;
      throw error;
    }

    if (!mongoose.Types.ObjectId.isValid(deliverableItemId)) {
      const error = new Error(
        `deliverableItemId ${deliverableItemId} is not a valid id`
      );
      error.code = 400;
      throw error;
    }

    const deliverableItemUpdated = await DeliverableItemRepository.updateTitle(
      deliverableItemId,
      createdBy,
      title
    );

    if (!deliverableItemUpdated) {
      const error = new Error("deliverableItem not found");
      error.code = 404;
      throw error;
    }
  }

  async deleteItem(deliverableItemId, deliverableId, createdBy) {
    if (!mongoose.Types.ObjectId.isValid(deliverableId)) {
      const error = new Error(
        `deliverableId ${deliverableId} is not a valid id`
      );
      error.code = 400;
      throw error;
    }

    if (!mongoose.Types.ObjectId.isValid(deliverableItemId)) {
      const error = new Error(
        `deliverableItemId ${deliverableItemId} is not a valid id`
      );
      error.code = 400;
      throw error;
    }

    const result = await DeliverableItemRepository.delete(
      deliverableItemId,
      deliverableId,
      createdBy
    );

    if (!result.success) {
      const error = new Error(
        !result.deliverable
          ? "deliverable not found"
          : "deliverable item not found"
      );
      error.code = 404;
      throw error;
    }
  }

  async deletePicture(deliverableItemId, deliverableId, createdBy) {
    if (!mongoose.Types.ObjectId.isValid(deliverableId)) {
      const error = new Error(
        `deliverableId ${deliverableId} is not a valid id`
      );
      error.code = 400;
      throw error;
    }

    if (!mongoose.Types.ObjectId.isValid(deliverableItemId)) {
      const error = new Error(
        `deliverableItemId ${deliverableItemId} is not a valid id`
      );
      error.code = 400;
      throw error;
    }

    const deliverableItem = await DeliverableItemRepository.findOne(
      deliverableItemId,
      createdBy
    );

    if (!deliverableItem) {
      const error = new Error("deliverableItem not found");
      error.code = 404;
      throw error;
    }

    const pictureId = deliverableItem.data.picture.id;

    await DeliverableItemRepository.deletePicture(deliverableItemId, createdBy);
    await CloudinaryRepository.deletePicture(pictureId);
  }
}

module.exports = new DeliverableItemService();
