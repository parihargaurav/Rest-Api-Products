require("dotenv").config();
const express = require("express");
const app = express();

const connectDB = require("./db/connect");
const PORT = process.env.PORT;

const products_routes = require("./routes/products");

app.get("/", (req, res) => {
  res.send("Hello World!");
});

// Middleware or to set router

app.use("/api/products", products_routes);

const start = async () => {
  try {
    await connectDB(process.env.MONGODB_URI); // passed as function argument
    app.listen(PORT, () => {
      console.log("Server is listening on port 3000");
    });
  } catch (e) {
    console.log(e);
  }
};

start();
