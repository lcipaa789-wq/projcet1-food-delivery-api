const Restaurant = require("./restaurants-model");

const createRestaurant = async (restaurantData) => {
  try {
    const newRestaurant = await Restaurant.create(restaurantData);
    return newRestaurant;
  } catch (error) {
    throw error;
  }
};
const getAllRestaurants = async () => {
  try {
    const restaurants = await Restaurant.find();
  } catch (error) {
    throw error;
  }
};
module.exports = { createRestaurant, getAllRestaurants };
