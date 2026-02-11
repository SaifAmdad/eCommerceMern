const express = require("express");
const morgan = require("morgan");
const bodyParser = require("body-parser");
const createError = require("http-errors");
const xssClean = require("xss-clean");
const rateLimit = require("express-rate-limit");
const userRouter = require("./routers/userRouter");
const seedRouter = require("./routers/seedRouter");
const { errorResponse } = require("./controllers/responseController");
const authRouter = require("./routers/authRouter");
const cookieParser = require("cookie-parser");
const cetegoryRouter = require("./routers/cetegoryRouter");
const { isAdmin } = require("./middlewares/auth");
const productRouter = require("./routers/productRouter");
const app = express();

const rateLimiter = rateLimit({
  windowMs: 1 * 60 * 1000,
  max: 5,
  message: "too many req, Try later!",
});

// app.use(rateLimiter);
app.use(xssClean());
app.use(cookieParser());
app.use(morgan("dev"));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use("/api", userRouter);
app.use("/api/auth", authRouter);
app.use("/api/seed", seedRouter);
app.use("/api/cetegory", isAdmin, cetegoryRouter);
app.use("/api", productRouter);
app.get("/test", (req, res) => {
  res.status(200).send({
    message: "Products are returnd",
  });
});

// client err hendling
app.use((req, res, next) => {
  next(createError(404, "rout not found"));
});

// server err hendling
app.use((err, req, res, next) => {
  errorResponse(res, {
    statusCode: err.status,
    message: err.message,
  });

  next();
});

module.exports = app;
