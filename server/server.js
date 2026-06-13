const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config({
  path: "./.env",
});

const PORT = process.env.PORT || 4000;
const MONGO_URI = process.env.MONGO_URI;

const productRoutes = require("./routes/productRoutes");
const categoryRoutes = require("./routes/categoryRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/products", productRoutes);
app.use("/api/categorie", categoryRoutes);
// app.use("/api/categories", categoryRoutes);

// DB connectionw
mongoose
  .connect(MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log("MongoDB Connection Failed", err));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
