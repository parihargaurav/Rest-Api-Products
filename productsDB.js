// to carry  products.json data to load to database and use it

require("dotenv").config();
const Products = require("./models/products");
const connectDB = require("./db/connect");

const ProductJson  = require("./products.json");

const start = async () => {
    try {
        await connectDB(process.env.MONGODB_URI);
        await Products.deleteMany();// to delete previous data
        await Products.create(ProductJson);
        console.log("Success");
        process.exit(0);
    } catch (error) {
        console.log(error);
        process.exit(1);
    }
};

start();
