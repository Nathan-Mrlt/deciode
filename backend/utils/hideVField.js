module.exports = function hideVField(schema) {
  function transform(doc, ret) {
    delete ret.__v;
    return ret;
  }

  schema.set("toJSON", { transform });
  schema.set("toObject", { transform });
};
