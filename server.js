require("dotenv").config();
const express = require("express");

const app = express();
const PORT = process.env.PORT;

app.use(express.json());

app.use((req, res, next) => {
  console.log(`${req.method} - ${req.url}`);
  next();
});

app.post("/", (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) {
    return res
      .status(400)
      .json({ error: "You have provided no name and email" });
  }
  res.status(201).json({ message: `Hello ${name}` });
});

app.get("/:id", (req, res) => {
  const id = req.params.id;
  res.send(`UserID: ${id}`);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
