const validateFields = (requiredFields, location = "body") => {
  // Ex: requiredFields = [{ name: "id", type: "string" }, { name: "age", type: "number" }]
  return (req, res, next) => {
    const data = req[location] || {};

    const missingFields = [];
    const invalidTypeFields = [];

    requiredFields.forEach((field) => {
      if (data[field.name] === undefined) {
        missingFields.push(field.name);
      } else {
        let type = typeof data[field.name];
        if (type === "object" && Array.isArray(data[field.name])) {
          type = "array";
        }
        if (type !== field.type) {
          invalidTypeFields.push(
            `${field.name} should be ${field.type} (received ${type})`
          );
        }
      }
    });

    if (missingFields.length > 0) {
      return res.status(400).json({
        success: false,
        error: `fields missing: ${missingFields.join(", ")}`,
      });
    }

    if (invalidTypeFields.length > 0) {
      return res.status(400).json({
        success: false,
        error: `fields type error: ${invalidTypeFields.join(", ")}`,
      });
    }

    next();
  };
};

module.exports = validateFields;
