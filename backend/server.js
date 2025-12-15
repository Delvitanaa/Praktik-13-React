const express = require("express");
const fs = require("fs");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

const dataPath = path.join(__dirname, "product.json");

if (!fs.existsSync(dataPath)) {
  fs.writeFileSync(dataPath, JSON.stringify([]));
}

app.get("/products", (req, res) => {
  const data = fs.readFileSync(dataPath);
  res.json(JSON.parse(data));
});

app.post("/products", (req, res) => {
  const data = JSON.parse(fs.readFileSync(dataPath));
  data.push(req.body);
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
  res.json({ message: "Product added" });
});

app.listen(3001, () => {
  console.log("Server running on http://localhost:3001");
});
