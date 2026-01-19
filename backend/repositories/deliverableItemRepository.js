const { Deliverable, DeliverableItem } = require("../models");
const mongoose = require("mongoose");

class DeliverableItemRepository {
  async create(itemType, title, createdBy, initialValue, deliverableId) {
    const newDeliverableItem = new DeliverableItem({
      itemType,
      title,
      createdBy,
      data: initialValue,
    });

    const deliverableItem = await newDeliverableItem.save();

    await Deliverable.findOneAndUpdate(
      {
        _id: deliverableId,
        createdBy,
      },
      { $push: { deliverableItems: deliverableItem._id } }
    );

    return deliverableItem;
  }

  async findOne(deliverableItemId, createdBy) {
    return await DeliverableItem.findOne({
      _id: deliverableItemId,
      createdBy,
    });
  }

  async update(deliverableItemId, createdBy, data) {
    return await DeliverableItem.findOneAndUpdate(
      {
        createdBy,
        _id: deliverableItemId,
      },
      { data },
      { new: true }
    );
  }

  async updatePicture(deliverableItemId, createdBy, picture) {
    return await DeliverableItem.findOneAndUpdate(
      {
        createdBy,
        _id: deliverableItemId,
      },
      { "data.picture": picture },
      { new: true }
    );
  }

  async updateTitle(deliverableItemId, createdBy, title) {
    return await DeliverableItem.findOneAndUpdate(
      {
        createdBy,
        _id: deliverableItemId,
      },
      { title },
      { new: true }
    );
  }

  async toggleTitleDisplay(deliverableItemId, createdBy) {
    const deliverableItem = await DeliverableItem.findOne({
      _id: deliverableItemId,
      createdBy,
    });

    if (deliverableItem) {
      deliverableItem.data.isTitleDisplayed =
        !deliverableItem.data.isTitleDisplayed;
      await deliverableItem.save();
    }

    return deliverableItem;
  }

  async delete(deliverableItemId, deliverableId, createdBy) {
    const result = {
      success: true,
      deliverable: true,
      deliverableItem: true,
    };

    const session = await mongoose.startSession();
    try {
      await session.withTransaction(async () => {
        const deliverable = await Deliverable.findOneAndUpdate(
          {
            _id: deliverableId,
            createdBy,
          },
          { $pull: { deliverableItems: deliverableItemId } },
          { session }
        );

        if (!deliverable) {
          result.success = false;
          result.deliverable = false;
          session.abortTransaction();
          return;
        }

        const deliverableItem = await DeliverableItem.findOneAndDelete(
          {
            _id: deliverableItemId,
            createdBy,
          },
          { session }
        );

        if (!deliverableItem) {
          result.success = false;
          result.deliverableItem = false;
          session.abortTransaction();
          return;
        }
      });
    } finally {
      await session.endSession();
    }

    return result;
  }

  async deletePicture(deliverableItemId, createdBy) {
    return await DeliverableItem.findOneAndUpdate(
      {
        _id: deliverableItemId,
        createdBy,
      },
      { $unset: { "data.picture": "" } }
    );
  }
}

module.exports = new DeliverableItemRepository();
