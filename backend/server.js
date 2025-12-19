require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

connectDB();

const app = express();

/* ✅ MIDDLEWARE */
app.use(cors());
app.use(express.json()); 

/* ✅ ROUTES */
app.use("/api/equipment", require("./routes/equipment.routes"));

/* ✅ TEST ROUTE */
app.get("/", (req, res) => {
    res.send("API is running");
});

const PORT = process.env.PORT || 5040;
app.listen(PORT, () =>
    console.log(`Server running on port ${PORT}`)
);
