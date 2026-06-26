require('dotenv').config();
const mongoose = require('mongoose');
const Dish = require('./models/Dish');
const dishesData = require('./data/dishes.json');

const seedDB = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB');
  await Dish.deleteMany({});
  await Dish.insertMany(dishesData);
  console.log(`Seeded ${dishesData.length} dishes`);
  process.exit(0);
};

seedDB();
