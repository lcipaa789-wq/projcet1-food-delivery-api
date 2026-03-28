const mongoose = required("mongoose");
const ObjectId = mongoose.Schema.Types.ObjectId;
const menuSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  category: {
    type: String,
    default: "",
  },
  restaurant: {
    type: ObjectId,
    ref: "Restaurant",
    required: true,
  },
  // ObjectId restaurant
});
const Menu = mongoose.model("Menu", menuSchema);
module.exports = Menu;
