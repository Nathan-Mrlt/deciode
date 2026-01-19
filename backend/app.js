require("dotenv").config();
require("./database");
var express = require("express");
var path = require("path");
var cookieParser = require("cookie-parser");
var logger = require("morgan");

const { checkAuth } = require("./middlewares");
const usersRouter = require("./routes/users");
const authRouter = require("./routes/auth");
const deliverablesRouter = require("./routes/deliverables");

var app = express();

const fileUpload = require("express-fileupload");
app.use(fileUpload());

const cors = require("cors");
app.use(
  cors({
    origin: ["http://192.168.1.12:3001", "http://localhost:3001"],
    credentials: true, // transmission des cookies
  })
);

app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

app.use(checkAuth);
app.use("/users", usersRouter);
app.use("/auth", authRouter);
app.use("/deliverables", deliverablesRouter);

module.exports = app;
