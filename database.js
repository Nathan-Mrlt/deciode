const mongoose = require("mongoose");

mongoose
  .connect(process.env.MONGODB_CONNECTION_STRING, { connectTimeoutMS: 2000 })
  .then(() => console.log("✅ Database connected"))
  .catch((error) => console.error(error));
