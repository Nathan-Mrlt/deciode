const { Deliverable, DeliverableItem } = require("../models");
const mongoose = require("mongoose");
const cloudinary = require("cloudinary").v2;
const fs = require("fs");

exports.getAll = async (req, res) => {
  try {
    const { userId } = req.user;

    const deliverables = await Deliverable.find({ createdBy: userId })
      .populate({ path: "createdBy", select: ["firstname", "lastname"] })
      .select("-deliverableItems");

    res.json({ success: true, data: deliverables });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "internal servor error" });
  }
};

exports.get = async (req, res) => {
  try {
    const { userId } = req.user;
    const { deliverableId } = req.params;

    const deliverable = await Deliverable.findOne({
      createdBy: userId,
      _id: deliverableId,
    })
      .populate({ path: "deliverableItems", select: ["itemType"] })
      .select("-createdAt -createdBy -updatedAt");

    res.json({ success: true, data: deliverable });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "internal servor error" });
  }
};

exports.create = async (req, res) => {
  try {
    const { userId } = req.user;
    const { name, template } = req.body;

    if (template !== "custom") {
      return res.status(400).json({
        success: false,
        error: `template ${template} is not a valid template`,
      });
    }

    const newDeliverable = new Deliverable({
      name,
      createdBy: userId,
      deliverableItems: [],
    });

    const { _id } = await newDeliverable.save();

    res.status(201).json({ success: true, data: { _id } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "internal servor error" });
  }
};

exports.delete = async (req, res) => {
  try {
    const { userId } = req.user;
    const { deliverableId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(deliverableId)) {
      return res.status(400).json({
        success: false,
        error: `deliverableId ${deliverableId} is not a valid id`,
      });
    }

    const deliverable = await Deliverable.findOne({
      _id: deliverableId,
      createdBy: userId,
    });

    if (!deliverable) {
      return res.status(404).json({
        success: false,
        error: "deliverable not found",
      });
    }

    const { deliverableItems } = deliverable;
    await DeliverableItem.deleteMany({ _id: { $in: deliverableItems } });

    await deliverable.deleteOne();

    res.json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "internal servor error" });
  }
};

exports.updateItems = async (req, res) => {
  try {
    const { userId } = req.user;
    const { deliverableId } = req.params;
    const { deliverableItems } = req.body;

    if (!mongoose.Types.ObjectId.isValid(deliverableId)) {
      return res.status(400).json({
        success: false,
        error: `deliverableId ${deliverableId} is not a valid id`,
      });
    }

    const result = await Deliverable.findOneAndUpdate(
      { _id: deliverableId, createdBy: userId },
      { deliverableItems },
      { new: true }
    );

    if (!result) {
      res.status(404).json({ success: false, error: "deliverable not found" });
    }

    res.json({ success: true, data: result });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "internal servor error" });
  }
};

exports.rename = async (req, res) => {
  try {
    const { userId } = req.user;
    const { deliverableId } = req.params;
    const { name } = req.body;

    const result = await Deliverable.findOneAndUpdate(
      {
        _id: deliverableId,
        createdBy: userId,
      },
      {
        name,
      },
      { new: true }
    );

    if (!result) {
      return res
        .status(404)
        .json({ success: false, error: "deliverable not found" });
    }

    res.json({ success: true, data: { name: result.name } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "internal servor error" });
  }
};

exports.updateThumbnail = async (req, res) => {
  try {
    const { userId } = req.user;
    const { deliverableId } = req.params;
    const { name } = req.files.thumbnail;

    // 1. Chercher s'il y a un livrable et une photo
    const deliverable = await Deliverable.findOne({
      _id: deliverableId,
      createdBy: userId,
    });

    if (!deliverable) {
      return res
        .status(404)
        .json({ success: false, error: "deliverable not found" });
    }

    const thumbnailPath = `./tmp/${name}`;

    const resultMove = await req.files.thumbnail.mv(thumbnailPath);

    if (resultMove) {
      throw new Error(resultMove);
    }

    // 2. Supprimer la photo s'il y en a une
    if (deliverable.thumbnail) {
      await cloudinary.uploader.destroy(deliverable.thumbnail.id);
    }

    // 3. Uploader la photo
    const resultCloudinary = await cloudinary.uploader.upload(thumbnailPath);
    fs.unlinkSync(thumbnailPath);

    const { secure_url, width, height, format, public_id } = resultCloudinary;
    const thumbnail = { url: secure_url, width, height, format, id: public_id };

    // 4. sauvegarder la photo
    deliverable.thumbnail = thumbnail;
    await deliverable.save();

    res.json({ success: true, data: thumbnail });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "internal servor error" });
  }
};

exports.deleteThumbnail = async (req, res) => {
  try {
    const { userId } = req.user;
    const { deliverableId } = req.params;

    const deliverable = await Deliverable.findOne({
      _id: deliverableId,
      createdBy: userId,
    });

    if (!deliverable) {
      return res
        .status(404)
        .json({ success: false, error: "deliverable not found" });
    }

    if (!deliverable.thumbnail) {
      return res
        .status(404)
        .json({ success: false, error: "thumbnail not found" });
    }

    await cloudinary.uploader.destroy(deliverable.thumbnail.id);

    deliverable.thumbnail = undefined;
    await deliverable.save();

    res.json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "internal servor error" });
  }
};
