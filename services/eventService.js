const mongoose = require("mongoose");
const { EventRepository, DeliverableRepository } = require("../repositories");

class EventService {
  async createEvent(deliverableId, createdBy, eventData) {
    const { title, description, interest } = eventData;

    if (!mongoose.Types.ObjectId.isValid(deliverableId)) {
      const error = new Error(
        `deliverableId ${deliverableId} is not a valid id`
      );
      error.code = 400;
      throw error;
    }

    if (!["normal", "important", "critical"].includes(interest)) {
      const error = new Error(`interest ${interest} is not a valid value`);
      error.code = 400;
      throw error;
    }

    const deliverable = await DeliverableRepository.findOne(
      deliverableId,
      createdBy
    );

    if (!deliverable) {
      const error = new Error("deliverable not found");
      error.code = 404;
      throw error;
    }

    const event = await EventRepository.create({
      title,
      description,
      interest,
      createdBy,
      deliverable: deliverableId,
    });

    return event;
  }

  async findEvents(deliverableId, createdBy) {
    if (!mongoose.Types.ObjectId.isValid(deliverableId)) {
      const error = new Error(
        `deliverableId ${deliverableId} is not a valid id`
      );
      error.code = 400;
      throw error;
    }

    const events = await EventRepository.findMany(deliverableId, createdBy);

    return events;
  }

  async findEvent(eventId, deliverableId, createdBy) {
    if (!mongoose.Types.ObjectId.isValid(deliverableId)) {
      const error = new Error(
        `deliverableId ${deliverableId} is not a valid id`
      );
      error.code = 400;
      throw error;
    }

    if (!mongoose.Types.ObjectId.isValid(eventId)) {
      const error = new Error(`eventId ${eventId} is not a valid id`);
      error.code = 400;
      throw error;
    }

    const event = await EventRepository.findOne(
      eventId,
      deliverableId,
      createdBy
    );

    if (!event) {
      const error = new Error("event not found");
      error.code = 404;
      throw error;
    }

    return event;
  }

  async updateEvent(eventId, deliverableId, createdBy, eventData) {
    const { title, description, interest } = eventData;

    if (!mongoose.Types.ObjectId.isValid(eventId)) {
      const error = new Error(`enventId ${eventId} is not a valid id`);
      error.code = 400;
      throw error;
    }

    if (!mongoose.Types.ObjectId.isValid(deliverableId)) {
      const error = new Error(
        `deliverableId ${deliverableId} is not a valid id`
      );
      error.code = 400;
      throw error;
    }

    if (!["normal", "important", "critical"].includes(interest)) {
      const error = new Error(`interest ${interest} is not a valid value`);
      error.code = 400;
      throw error;
    }

    const eventUpdated = await EventRepository.update(
      eventId,
      deliverableId,
      createdBy,
      { title, description, interest }
    );

    if (!eventUpdated) {
      const error = new Error("event not found");
      error.code = 404;
      throw error;
    }
  }

  async deleteEvent(eventId, deliverableId, createdBy) {
    if (!mongoose.Types.ObjectId.isValid(eventId)) {
      const error = new Error(`enventId ${eventId} is not a valid id`);
      error.code = 400;
      throw error;
    }

    if (!mongoose.Types.ObjectId.isValid(deliverableId)) {
      const error = new Error(
        `deliverableId ${deliverableId} is not a valid id`
      );
      error.code = 400;
      throw error;
    }

    const eventDeleted = await EventRepository.delete(
      eventId,
      deliverableId,
      createdBy
    );

    if (!eventDeleted) {
      const error = new Error("event not found");
      error.code = 404;
      throw error;
    }
  }
}

module.exports = new EventService();
