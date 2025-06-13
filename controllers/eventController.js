const mongoose = require("mongoose");
const { Deliverable, Event } = require("../models");

exports.getAll = async (req, res) => {
  try {
    const { userId } = req.user;
    const { deliverableId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(deliverableId)) {
      return res.status(400).json({
        success: false,
        error: `deliverableId ${deliverableId} is not a valid id`,
      });
    }

    const events = await Event.find({
      deliverable: deliverableId,
      createdBy: userId,
    })
      .populate({ path: "createdBy", select: ["firstname", "lastname"] })
      .select("-deliverable -updatedAt")
      .sort({ createdAt: -1 });

    res.json({ success: true, data: events });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "internal servor error" });
  }
};

exports.get = async (req, res) => {
  try {
    const { userId } = req.user;
    const { deliverableId, eventId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(deliverableId)) {
      return res.status(400).json({
        success: false,
        error: `deliverableId ${deliverableId} is not a valid id`,
      });
    }

    if (!mongoose.Types.ObjectId.isValid(eventId)) {
      return res.status(400).json({
        success: false,
        error: `eventId ${eventId} is not a valid id`,
      });
    }

    const event = await Event.findOne({
      deliverable: deliverableId,
      createdBy: userId,
      _id: eventId,
    })
      .populate({ path: "createdBy", select: ["firstname", "lastname"] })
      .select("-deliverable -updatedAt");

    if (!event)
      res.status(404).json({ success: false, error: "event not found" });

    res.json({ success: true, data: event });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "internal servor error" });
  }
};

exports.add = async (req, res) => {
  try {
    const { userId } = req.user;
    const { deliverableId } = req.params;
    const { title, description, interest } = req.body;

    if (!mongoose.Types.ObjectId.isValid(deliverableId)) {
      return res.status(400).json({
        success: false,
        error: `deliverableId ${deliverableId} is not a valid id`,
      });
    }

    if (!["normal", "important", "critical"].includes(interest)) {
      return res.status(400).json({
        success: false,
        error: `interest ${interest} is not a valid value`,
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

    const newEvent = new Event({
      title,
      description,
      interest,
      createdBy: userId,
      deliverable: deliverableId,
    });

    const event = await newEvent.save();

    const { _id } = event;

    const eventPopulated = await Event.findById(_id)
      .populate({ path: "createdBy", select: ["firstname", "lastname"] })
      .select("-deliverable -updatedAt");

    res.status(201).json({ success: true, data: eventPopulated });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "internal servor error" });
  }
};

exports.update = async (req, res) => {
  try {
    const { userId } = req.user;
    const { deliverableId, eventId } = req.params;
    const { title, description, interest } = req.body;

    if (!mongoose.Types.ObjectId.isValid(deliverableId)) {
      return res.status(400).json({
        success: false,
        error: `deliverableId ${deliverableId} is not a valid id`,
      });
    }

    if (!mongoose.Types.ObjectId.isValid(eventId)) {
      return res.status(400).json({
        success: false,
        error: `eventId ${eventId} is not a valid id`,
      });
    }

    if (!["normal", "important", "critical"].includes(interest)) {
      return res.status(400).json({
        success: false,
        error: `interest ${interest} is not a valid value`,
      });
    }

    const eventUpdated = await Event.findOneAndUpdate(
      {
        createdBy: userId,
        _id: eventId,
        deliverable: deliverableId,
      },
      { title, description, interest },
      { new: true }
    );

    if (!eventUpdated) {
      return res.status(404).json({ success: false, error: "event not found" });
    }

    res.json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: "internal servor error" });
  }
};

exports.delete = async (req, res) => {
  try {
    const { userId } = req.user;
    const { deliverableId, eventId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(deliverableId)) {
      return res.status(400).json({
        success: false,
        error: `deliverableId ${deliverableId} is not a valid id`,
      });
    }

    if (!mongoose.Types.ObjectId.isValid(eventId)) {
      return res.status(400).json({
        success: false,
        error: `eventId ${eventId} is not a valid id`,
      });
    }

    const eventDeleted = await Event.findOneAndDelete({
      _id: eventId,
      createdBy: userId,
      deliverable: deliverableId,
    });

    if (!eventDeleted) {
      return res.status(404).json({ success: false, error: "event not found" });
    }

    res.json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: error });
  }
};
