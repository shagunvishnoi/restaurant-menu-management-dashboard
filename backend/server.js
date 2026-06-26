require('dotenv').config();
const express = require('express');
const http = require('http');
const cors = require('cors');
const mongoose = require('mongoose');
const { Server } = require('socket.io');
const dishRoutes = require('./routes/dishRoutes');
const Dish = require('./models/Dish');

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

app.use('/api/dishes', dishRoutes);
io.on('connection', (socket) => console.log('Client connected:', socket.id));

const watchForChanges = () => {
  const changeStream = Dish.watch();
  changeStream.on('change', async () => {
    const dishes = await Dish.find().sort({ dishId: 1 });
    io.emit('dishesUpdated', dishes);
  });
};

const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI).then(() => {
  console.log('Connected to MongoDB');
  server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  watchForChanges();
});
