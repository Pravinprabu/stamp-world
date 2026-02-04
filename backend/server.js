const express = require("express");
const app = express();

app.get("/", (req, res) => {
    res.send("Stamp Collector Backend is running 🚀");
});

app.get("/stamps", (req, res) => {
    res.json([
        { name: "India 1947", price: 500 },
        { name: "UK Penny Black", price: 1200 }
    ]);
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
