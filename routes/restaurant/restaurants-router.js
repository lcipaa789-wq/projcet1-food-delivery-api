const express = require("express");
const {
  createRestaurant,
  getAllRestaurants,
  getRestaurantById,
  updateRestaurant,
  deleteRestaurant,
} = require("./restaurants-controller");
const router = express.Router();
//post
router.post("/", async (req, res) => {
  try {
    const restaurant = await createRestaurant(req.body);
    res.json({
      message: "success",
      payload: restaurant,
    });
  } catch (error) {
    res.status(500).json({
      message: "failure",
      payload: error.message,
    });
  }
});
//get all restaurants
router.get("/", async (req, res) => {
  try {
    const allRestaurants = await getAllRestaurants();
    res.json({
      message: "success",
      payload: allRestaurants,
    });
  } catch (error) {
    res.status(500).json({
      message: "failure",
      payload: error.message,
    });
  }
});
//get by restaurant ID
router.get("/id", async (req, res) => {
  try {
    const restaurant = await getRestaurantById(req.params.id);
    res.json({
      message: "success",
      payload: restaurant,
    });
  } catch (error) {
    res.status(500).json({
      message: "failure",
      payload: error.message,
    });
  }
});
//update restaurant - put
router.put("/id", async (req, res) => {
  try {
    const updatedRestaurant = await updateRestaurant(req.body);
    res.json({
      message: "success",
      payload: updatedRestaurant,
    });
  } catch (error) {
    res.status(500).json({
      message: "failure",
      payload: error.message,
    });
  }
});
//delete restaurant
router.delete("/id", async (req, res) => {
  try {
    const deletedRestaurant = await deleteRestaurant(req.params.id);
    res.json({
      message: "success",
      payload: `${deletedRestaurant.name} has been removed from database`,
    });
  } catch (error) {
    res.status(500).json({
      message: "failure",
      payload: error.message,
    });
  }
});
module.exports = router;
