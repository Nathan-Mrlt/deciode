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
    const eventData = req.body;

    await EventService.updateEvent(eventId, deliverableId, userId, eventData);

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

exports.delete = async (req, res) => {
  try {
    const { userId } = req.user;
    const { deliverableId, eventId } = req.params;

    await EventService.deleteEvent(eventId, deliverableId, userId);

    res.json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: error });
  }
};
