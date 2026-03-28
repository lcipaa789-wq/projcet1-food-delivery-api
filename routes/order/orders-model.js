const mongoose = require("mongoose");
const ObjectId = mongoose.Schema.Types.ObjectId;

const orderSchema = new mongoose.Schema({
  user: {
    type: ObjectId,
    ref: "User",
    reuired: true,
  },
  restaurant: {
    type: ObjectId,
    ref: "Restaurant",
    required: true,
  },
  items: [
    {
      menuItem: {
        type: ObjectId,
        ref: "Menu",
        required: true,
      },
      quantity: {
        type: Number,
        reuired: true,
      },
    },
  ],
  totalPrice: {
    type: Number,
    required: true,
  },
  status: {
    type: String,
    required: true,
  },
});
const Order = mongoose.model("Order", orderSchema);
module.exports = Order;
