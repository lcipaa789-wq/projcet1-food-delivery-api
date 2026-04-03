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
    return restaurants;
  } catch (error) {
    throw error;
  }
};
const getRestaurantById = async (restaurantId) => {
  try {
    const restaurant = await Restaurant.findById(restaurantId);
    if (!restaurant) {
      throw "Restaurant not found!";
    }
  } catch (error) {
    throw error;
  }
};
const updateRestaurant = async (restaurantId, restaurantData) => {
  try {
    const updatedRestaurant = await Restaurant.findByIdAndUpdate(
      restaurantId,
      restaurantData,
      {
        new: true,
      },
    );
    if (!updatedRestaurant) {
      throw "Restaurant to update not found";
    }
    return updatedRestaurant;
  } catch (error) {
    throw error;
  }
};
const deleteRestaurant = async (restaurantId) => {
  try {
    const restaurantToDelete = await Restaurant.findByIdAndDelete(restaurantId);
    if (!restaurantToDelete) {
      throw "Restaurant to delete not found";
    }
    return restaurantToDelete;
  } catch (error) {
    throw error;
  }
};

module.exports = {
  createRestaurant,
  getAllRestaurants,
  getRestaurantById,
  updateRestaurant,
  deleteRestaurant,
};
