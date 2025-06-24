const mongoose = require("mongoose");
const tools = require("../data/toolsReference.json");
const cloudinary = require("cloudinary").v2;
const fs = require("fs");

const { DeliverableItem, Deliverable } = require("../models");

// Note pour plus tard : inclure vérification que l'outil est bien dans le livrable de l'utilisateur
exports.getItem = async (req, res) => {
  try {
    const { userId } = req.user;
    const { deliverableId, deliverableItemId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(deliverableId)) {
      return res.status(400).json({
        success: false,
        error: `deliverableId ${deliverableId} is not a valid id`,
      });
    }

    if (!mongoose.Types.ObjectId.isValid(deliverableItemId)) {
      return res.status(400).json({
        success: false,
        error: `deliverableItemId ${deliverableItemId} is not a valid id`,
      });
    }

    const deliverableItem = await DeliverableItem.findOne({
      _id: deliverableItemId,
      createdBy: userId,
    });

    if (!deliverableItem) {
      res
        .status(404)
        .json({ success: false, error: "deliverableItem not found" });
    }
    res.json({ success: true, data: deliverableItem });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "internal servor error" });
  }
};

exports.addItem = async (req, res) => {
  try {
    const { userId } = req.user;
    const { deliverableId } = req.params;
    const { itemType } = req.body;

    if (!mongoose.Types.ObjectId.isValid(deliverableId)) {
      return res.status(400).json({
        success: false,
        error: `deliverableId ${deliverableId} is not a valid id`,
      });
    }

    if (!tools.some((tool) => tool.itemType === itemType)) {
      return res.status(400).json({
        success: false,
        error: `itemType ${itemType} is not a valid type`,
      });
    }

    const deliverable = await Deliverable.findOne({
      createdBy: userId,
      _id: deliverableId,
    });

    if (!deliverable) {
      return res
        .status(404)
        .json({ success: false, error: "deliverable not found" });
    }
    const { title, initialValue } = tools.find(
      (tool) => tool.itemType === itemType
    );

    const newDeliverableItem = new DeliverableItem({
      itemType,
      title: title,
      createdBy: userId,
      data: initialValue,
    });

    const deliverableItem = await newDeliverableItem.save();
    const deliverableItemId = deliverableItem._id;

    deliverable.deliverableItems.push(deliverableItemId);
    await deliverable.save();

    res.status(201).json({
      success: true,
      data: { _id: deliverableItemId, itemType: deliverableItem.itemType },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "internal servor error" });
  }
};

exports.updateItem = async (req, res) => {
  try {
    const { userId } = req.user;
    const { deliverableId, deliverableItemId } = req.params;
    const { data } = req.body;

    if (!mongoose.Types.ObjectId.isValid(deliverableId)) {
      return res.status(400).json({
        success: false,
        error: `deliverableId ${deliverableId} is not a valid id`,
      });
    }

    if (!mongoose.Types.ObjectId.isValid(deliverableItemId)) {
      return res.status(400).json({
        success: false,
        error: `deliverableItemId ${deliverableItemId} is not a valid id`,
      });
    }

    const deliverableItemUpdated = await DeliverableItem.findOneAndUpdate(
      {
        createdBy: userId,
        _id: deliverableItemId,
      },
      { data },
      { new: true }
    );

    if (!deliverableItemUpdated) {
      return res
        .status(404)
        .json({ success: false, error: "deliverableItem not found" });
    }

    res.json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "internal servor error" });
  }
};

exports.updatePicture = async (req, res) => {
  try {
    const { userId } = req.user;
    const { deliverableId, deliverableItemId } = req.params;
    const { name } = req.files.picture;

    if (!mongoose.Types.ObjectId.isValid(deliverableId)) {
      return res.status(400).json({
        success: false,
        error: `deliverableId ${deliverableId} is not a valid id`,
      });
    }

    if (!mongoose.Types.ObjectId.isValid(deliverableItemId)) {
      return res.status(400).json({
        success: false,
        error: `deliverableItemId ${deliverableItemId} is not a valid id`,
      });
    }

    // 1. Chercher si l'item existe et s'il y a une photo
    const deliverableItem = await DeliverableItem.findOne({
      _id: deliverableItemId,
      createdBy: userId,
    });

    if (!deliverableItem) {
      return res
        .status(404)
        .json({ success: false, error: "deliverableItem not found" });
    }

    const picturePath = `./tmp/${name}`;

    const resultMove = await req.files.picture.mv(picturePath);

    if (resultMove) {
      throw new Error(resultMove);
    }

    // 2. Supprimer la photo s'il y en a une
    if (deliverableItem.data.picture) {
      await cloudinary.uploader.destroy(deliverableItem.data.picture.id);
    }

    // 3. Uploader la photo
    const resultCloudinary = await cloudinary.uploader.upload(picturePath);
    fs.unlinkSync(picturePath);

    const { secure_url, width, height, format, public_id } = resultCloudinary;
    const picture = { url: secure_url, width, height, format, id: public_id };

    // 4. sauvegarder la photo
    deliverableItem.data.picture = picture;
    deliverableItem.markModified("data");
    const saveResult = await deliverableItem.save();

    res.json({ success: true, data: picture });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "internal servor error" });
  }
};

exports.updateIsTitleDisplayed = async (req, res) => {
  try {
    const { userId } = req.user;
    const { deliverableId, deliverableItemId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(deliverableId)) {
      return res.status(400).json({
        success: false,
        error: `deliverableId ${deliverableId} is not a valid id`,
      });
    }

    if (!mongoose.Types.ObjectId.isValid(deliverableItemId)) {
      return res.status(400).json({
        success: false,
        error: `deliverableItemId ${deliverableItemId} is not a valid id`,
      });
    }

    const deliverableItem = await DeliverableItem.findOne({
      _id: deliverableItemId,
      createdBy: userId,
    });

    if (!deliverableItem) {
      return res
        .status(404)
        .json({ success: false, error: "deliverableItem not found" });
    }

    deliverableItem.isTitleDisplayed = !deliverableItem.isTitleDisplayed;

    await deliverableItem.save();

    res.json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "internal servor error" });
  }
};

exports.renameItem = async (req, res) => {
  try {
    const { userId } = req.user;
    const { deliverableId, deliverableItemId } = req.params;
    const { title } = req.body;

    if (!mongoose.Types.ObjectId.isValid(deliverableId)) {
      return res.status(400).json({
        success: false,
        error: `deliverableId ${deliverableId} is not a valid id`,
      });
    }

    if (!mongoose.Types.ObjectId.isValid(deliverableItemId)) {
      return res.status(400).json({
        success: false,
        error: `deliverableItemId ${deliverableItemId} is not a valid id`,
      });
    }

    const deliverableItemUpdated = await DeliverableItem.findOneAndUpdate(
      {
        createdBy: userId,
        _id: deliverableItemId,
      },
      { title },
      { new: true }
    );

    if (!deliverableItemUpdated) {
      return res
        .status(404)
        .json({ success: false, error: "deliverableItem not found" });
    }

    res.json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "internal servor error" });
  }
};

exports.deleteItem = async (req, res) => {
  try {
    const { userId } = req.user;
    const { deliverableId, deliverableItemId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(deliverableId)) {
      return res.status(400).json({
        success: false,
        error: `deliverableId ${deliverableId} is not a valid id`,
      });
    }

    if (!mongoose.Types.ObjectId.isValid(deliverableItemId)) {
      return res.status(400).json({
        success: false,
        error: `deliverableItemId ${deliverableItemId} is not a valid id`,
      });
    }

    const session = await mongoose.startSession();

    try {
      await session.withTransaction(async () => {
        const deliverable = await Deliverable.findOneAndUpdate(
          {
            _id: deliverableId,
            createdBy: userId,
          },
          { $pull: { deliverableItems: deliverableItemId } },
          { session }
        );

        if (!deliverable) throw new Error("deliverable not found");

        const deliverableItem = await DeliverableItem.findOneAndDelete(
          {
            _id: deliverableItemId,
            createdBy: userId,
          },
          { session }
        );

        if (!deliverableItem) throw new Error("deliverableItem not found");
      });
    } finally {
      await session.endSession();
    }

    res.json({ success: true });
  } catch (error) {
    console.error(error);
    if (
      error.message === "deliverable not found" ||
      error.message === "deliverableItem not found"
    ) {
      res.status(404).json({ success: false, error: error.message });
    } else {
      res.status(500).json({ success: false, error: error.message });
    }
  }
};

exports.deletePicture = async (req, res) => {
  try {
    const { userId } = req.user;
    const { deliverableId, deliverableItemId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(deliverableId)) {
      return res.status(400).json({
        success: false,
        error: `deliverableId ${deliverableId} is not a valid id`,
      });
    }

    if (!mongoose.Types.ObjectId.isValid(deliverableItemId)) {
      return res.status(400).json({
        success: false,
        error: `deliverableItemId ${deliverableItemId} is not a valid id`,
      });
    }

    const deliverableItem = await DeliverableItem.findOne({
      _id: deliverableItemId,
      createdBy: userId,
    });

    if (!deliverableItem) {
      return res
        .status(404)
        .json({ success: false, error: "deliverableItem not found" });
    }

    if (!deliverableItem.data.picture) {
      return res
        .status(404)
        .json({ success: false, error: "picture not found" });
    }

    await cloudinary.uploader.destroy(deliverableItem.data.picture.id);

    deliverableItem.data.picture = {};
    await deliverableItem.save();

    res.json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "internal servor error" });
  }
};
