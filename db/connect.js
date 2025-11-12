const mongoose = require("mongoose");

const connectDB = (uri) => { // parameter
  mongoose
    .connect(uri)
    .then(() => console.log("Database connected"))
    .catch((err) => console.log(err));
};

module.exports = connectDB;
