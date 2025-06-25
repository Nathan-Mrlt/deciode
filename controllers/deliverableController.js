const { Deliverable, DeliverableItem } = require("../models");
const { DeliverableService } = require("../services");
const cloudinary = require("cloudinary").v2;

exports.getAll = async (req, res) => {
  try {
    const { userId } = req.user;

    const data = await DeliverableService.findDeliverables(userId);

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

    const data = await DeliverableService.findDeliverable(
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

    const data = await DeliverableService.findDeliverable(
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

    const deliverableId = await DeliverableService.createDeliverable(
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

    await DeliverableService.deleteDeliverable(deliverableId, userId);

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

    const data = await DeliverableService.updateDeliverableItems(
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

    const savedName = await DeliverableService.renameDeliverable(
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
    const file = req.files.thumbnail;

    const thumbnail = await DeliverableService.updateThumbnail(
      deliverableId,
      userId,
      file
    );

    res.json({ success: true, data: thumbnail });
  } catch (error) {
    console.error(error);

    error.code
      ? res.status(error.code).json({ success: false, error: error.message })
      : res
          .status(500)
          .json({ success: false, error: "internal servor error" });
  }
};

exports.deleteThumbnail = async (req, res) => {
  try {
    const { userId } = req.user;
    const { deliverableId } = req.params;

    await DeliverableService.deleteThumbnail(deliverableId, userId);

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
