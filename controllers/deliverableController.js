const { Deliverable, DeliverableItem } = require("../models");
const { deliverableService } = require("../services");
const mongoose = require("mongoose");
const cloudinary = require("cloudinary").v2;
const fs = require("fs");

exports.getAll = async (req, res) => {
  try {
    const { userId } = req.user;

    const data = await deliverableService.findDeliverables(userId);

    res.json({ success: true, data });
  } catch (error) {
    console.error(error);

    error.code
      ? res.status(error.code).json({ success: false, error: error.message })
      : res
          .status(500)
          .json({ success: false, error: "internal servor error" });
  }
};

exports.get = async (req, res) => {
  try {
    const { userId } = req.user;
    const { deliverableId } = req.params;

    const data = await deliverableService.findDeliverable(
      deliverableId,
      userId
    );

    res.json({ success: true, data });
  } catch (error) {
    console.error(error);

    error.code
      ? res.status(error.code).json({ success: false, error: error.message })
      : res
          .status(500)
          .json({ success: false, error: "internal servor error" });
  }
};

exports.getThumbnail = async (req, res) => {
  try {
    const { userId } = req.user;
    const { deliverableId } = req.params;

    const data = await deliverableService.findDeliverable(
      deliverableId,
      userId
    );

    const { thumbnail } = data;

    res.json({ success: true, data: thumbnail || null });
  } catch (error) {
    console.error(error);

    error.code
      ? res.status(error.code).json({ success: false, error: error.message })
      : res
          .status(500)
          .json({ success: false, error: "internal servor error" });
  }
};

exports.create = async (req, res) => {
  try {
    const { userId } = req.user;
    const { name, template } = req.body;

    const deliverableId = await deliverableService.createDeliverable(
      userId,
      name,
      template
    );

    res.status(201).json({ success: true, data: { _id: deliverableId } });
  } catch (error) {
    console.error(error);

    error.code
      ? res.status(error.code).json({ success: false, error: error.message })
      : res
          .status(500)
          .json({ success: false, error: "internal servor error" });
  }
};

exports.delete = async (req, res) => {
  try {
    const { userId } = req.user;
    const { deliverableId } = req.params;

    await deliverableService.deleteDeliverable(deliverableId, userId);

    res.json({ success: true });
  } catch (error) {
    console.error(error);

    error.code
      ? res.status(error.code).json({ success: false, error: error.message })
      : res
          .status(500)
          .json({ success: false, error: "internal servor error" });
  }
};

exports.updateItems = async (req, res) => {
  try {
    const { userId } = req.user;
    const { deliverableId } = req.params;
    const { deliverableItems } = req.body;

    const data = await deliverableService.updateDeliverableItems(
      deliverableId,
      userId,
      deliverableItems
    );

    res.json({ success: true, data });
  } catch (error) {
    console.error(error);

    error.code
      ? res.status(error.code).json({ success: false, error: error.message })
      : res
          .status(500)
          .json({ success: false, error: "internal servor error" });
  }
};

exports.rename = async (req, res) => {
  try {
    const { userId } = req.user;
    const { deliverableId } = req.params;
    const { name } = req.body;

    const savedName = await deliverableService.renameDeliverable(
      deliverableId,
      userId,
      name
    );

    res.json({ success: true, data: { name: savedName } });
  } catch (error) {
    console.error(error);

    error.code
      ? res.status(error.code).json({ success: false, error: error.message })
      : res
          .status(500)
          .json({ success: false, error: "internal servor error" });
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
