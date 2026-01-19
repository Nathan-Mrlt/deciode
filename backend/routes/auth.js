var express = require("express");
var router = express.Router();

const { authController } = require("../controllers");
const { validateFields } = require("../middlewares");

router.post(
  "/register",
  validateFields([
    { name: "firstname", type: "string" },
    { name: "lastname", type: "string" },
    { name: "email", type: "string" },
    { name: "password", type: "string" },
  ]),
  authController.register
);

router.post(
  "/login",
  validateFields([
    { name: "email", type: "string" },
    { name: "password", type: "string" },
  ]),
  authController.login
);

module.exports = router;
