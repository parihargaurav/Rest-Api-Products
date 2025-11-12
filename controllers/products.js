const Product = require("../models/products");

const getAllProducts = async (req, res) => {
  // Destructure 'company' from the query parameters in the URL
  // Example: if user visits -> http://localhost:3000/api/products?company=apple
  // then req.query = { company: "apple" } and company = "apple"
  const { company, name, featured, sort, select } = req.query;

  // Create an empty object that will store dynamic filters for MongoDB
  // We'll add filters (like company, price, etc.) only if they exist in query params
  const queryObject = {};

  // Check if 'company' was provided in the URL query
  if (company) {
    // If yes, add it as a key-value pair to the query object
    // Example: queryObject = { company: "apple" }
    queryObject.company = company;

    // Log it to verify (will print 'apple' in your terminal)
  }

  if (featured) {
    queryObject.featured = featured;
  }

  // Check if 'name' was provided in the URL query
  if (name) {
    // If yes, add it as a key-value pair to the query object
    // Example: queryObject = { name: "iPhone 13" }
    queryObject.name = { $regex: name, $options: "i" };
  }

  let apiData = Product.find(queryObject);

  if(sort){
    let sortFix = sort.split(",").join(" ");
    apiData = apiData.sort(sortFix);
  }

  if(select){
    let selectFix = select.split(",").join(" ");
    apiData = apiData.select(selectFix);
  }

// pagination
let page = Number(req.query.page) || 1;
let limit = Number(req.query.limit) || 3;
let skip = (page - 1) * limit;

apiData = apiData.skip(skip).limit(limit);

  console.log(queryObject);
  // Use Mongoose to find products that match the queryObject filter
  // If queryObject = {}, it will fetch all products
  // If queryObject = { company: "apple" }, it will fetch only Apple products
  const myData = await apiData;

  // Send the filtered (or full) data as a JSON response to the client
  res.status(200).json({ myData, nbHits: myData.length });
};

const getAllProductsTesting = async (req, res) => {
//   const myData = await Product.find(req.query).sort("-name"); // name for ascending -name for descending
    // const myData = await Product.find(req.query).select("name"); // name is showing filter is done
  const myData = await Product.find(req.query).skip(1).limit(2);
  res.status(200).json({ myData });
};

module.exports = { getAllProducts, getAllProductsTesting };
