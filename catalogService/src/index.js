const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

let catalog = require("./products.json");

app.get("/products", (req, res) => {
  res.json(catalog.products);
});

app.get("/products/:id", (req, res) => {
  const product = catalog.products.find((p) => p.id === req.params.id);
  if (!product) return res.status(404).json({ message: "Not Found" });
  res.json(product);
});

app.post("/products", (req, res) => {
  const newProduct = {
    id: String(catalog.products.length + 1),
    ...req.body,
  };

  catalog.products.push(newProduct);
  res.json(newProduct);
});

app.put("/products/:id", (req, res) => {
  const index = catalog.products.findIndex((p) => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: "Not Found" });

  catalog.products[index] = {
    ...catalog.products[index],
    ...req.body,
  };

  res.json(catalog.products[index]);
});

app.delete("/products/:id", (req, res) => {
  const index = catalog.products.findIndex((p) => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: "Not Found" });

  catalog.products.splice(index, 1);

  res.json({ success: true });
});

app.listen(4001, () => console.log("Catalog Service running on port 4001"));
