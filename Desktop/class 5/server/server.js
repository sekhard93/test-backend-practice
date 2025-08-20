const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();
const app = express()
const port = 3000


// Connect to MongoDB
const mongodbURL=process.env.MONGODB_URL ;
mongoose.connect(mongodbURL);
const db= mongoose.connection;
db.on('error', console.error.bind(console, 'MongoDB connection error:'));
db.once('open', () => {
  console.log('Connected to MongoDB successfully');
});



app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})