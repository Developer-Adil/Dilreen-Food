const dotenv = require("dotenv");
const connectDB = require("./config/db");
const Restaurant = require("./models/Restaurant");
const Food = require("./models/Food");
const { restaurants, foods } = require("./data/seedData");

dotenv.config();

connectDB();

const importData = async () => {
  try {
    await Restaurant.deleteMany();
    await Food.deleteMany();

    const createdRestaurants = await Restaurant.insertMany(restaurants);

    const sampleFoods = foods.map((food, index) => {
      let restaurantIndex = 0;

      if (food.category === "Pizza") restaurantIndex = 1;
      if (food.category === "Burger") restaurantIndex = 2;
      if (food.category === "North Indian") restaurantIndex = 3;
      if (food.category === "South Indian") restaurantIndex = 3;

      return {
        ...food,
        restaurant: createdRestaurants[restaurantIndex]._id,
      };
    });

    await Food.insertMany(sampleFoods);

    console.log("Sample data imported successfully");
    process.exit();
  } catch (error) {
    console.error(`Seeder Error: ${error.message}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await Restaurant.deleteMany();
    await Food.deleteMany();

    console.log("Sample data destroyed successfully");
    process.exit();
  } catch (error) {
    console.error(`Destroy Error: ${error.message}`);
    process.exit(1);
  }
};

if (process.argv[2] === "-d") {
  destroyData();
} else {
  importData();
}