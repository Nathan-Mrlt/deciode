const mongoose = require("mongoose");
const { Deliverable, Event } = require("../models");
const { EventService } = require("../services");

exports.getAll = async (req, res) => {
  try {
    const { userId } = req.user;
    const { deliverableId } = req.params;

    const events = await EventService.findEvents(deliverableId, userId);

    res.json({ success: true, data: events });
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
    const { deliverableId, eventId } = req.params;

    const event = await EventService.findEvent(eventId, deliverableId, userId);

    res.json({ success: true, data: event });
  } catch (error) {
    console.error(error);

    error.code
      ? res.status(error.code).json({ success: false, error: error.message })
      : res
          .status(500)
          .json({ success: false, error: "internal servor error" });
  }
};

exports.add = async (req, res) => {
  try {
    const { userId } = req.user;
    const { deliverableId } = req.params;
    const eventData = req.body;

    const event = await EventService.createEvent(
      deliverableId,
      userId,
      eventData
    );

    res.status(201).json({ success: true, data: event });
  } catch (error) {
    console.error(error);

    error.code
      ? res.status(error.code).json({ success: false, error: error.message })
      : res
          .status(500)
          .json({ success: false, error: "internal servor error" });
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
