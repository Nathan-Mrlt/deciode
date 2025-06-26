const { Event } = require("../models");

class EventRepository {
  async create(eventData) {
    const newEvent = new Event(eventData);
    const event = await newEvent.save();

    return await Event.findById(event._id)
      .populate({ path: "createdBy", select: ["firstname", "lastname"] })
      .select("-deliverable -updatedAt");
  }

  async findMany(deliverableId, createdBy) {
    return await Event.find({
      deliverable: deliverableId,
      createdBy,
    })
      .populate({ path: "createdBy", select: ["firstname", "lastname"] })
      .select("-deliverable -updatedAt")
      .sort({ createdAt: -1 });
  }

  async findOne(eventId, deliverableId, createdBy) {
    return await Event.findOne({
      deliverable: deliverableId,
      createdBy,
      _id: eventId,
    })
      .populate({ path: "createdBy", select: ["firstname", "lastname"] })
      .select("-deliverable -updatedAt");
  }

  async update(eventId, deliverableId, createdBy, eventData) {
    return await Event.findOneAndUpdate(
      {
        createdBy,
        _id: eventId,
        deliverable: deliverableId,
      },
      { ...eventData },
      { new: true }
    );
  }

  async delete(eventId, deliverableId, createdBy) {
    return await Event.findOneAndDelete({
      _id: eventId,
      createdBy,
      deliverable: deliverableId,
    });
  }
}

module.exports = new EventRepository();
