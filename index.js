const express = require("express");
const logger = require("morgan");

const connectToMongoDB = require("./database/connectToMongoDB");
const app = express();

app.use(logger("dev"));
app.use(express.json());

const usersRouter = require("./routes/user/users-router");
app.use("/api/v1/users", usersRouter);
const menusRouter = require("./routes/menu/menus-router");
app.use("/api/v1/menus", menusRouter);
const ordersRouter = require("./routes/order/orders-router");
app.use("/api/v1/orders", ordersRouter);
const restaurantsRouter = require("./routes/restaurant/restaurants-router");
app.use("/api/v1/restaurants", restaurantsRouter);
const reviewsRouter = require("./routes/reviews/reviews-router");
app.use("/api/v1/reviews", reviewsRouter);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server os listening on PORT: ${PORT}`);
  connectToMongoDB();
});
