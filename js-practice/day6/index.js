const express = require("express");
const app = express();
app.use(express.json());
const port = 8000;

let user = [
  { name: "An", age: 20 },
  { name: "B", age: 18 },
];
user.push({ name: "vu", age: 22 });

app.get("/", (req, res) => {
  res.json("hello word");
});
app.get("/user", (req, res) => {
  res.json(user);
});

app.post("/", (req, res) => {
  const data = req.body;
  user.push({ name: data.name, age: data.age });
  res.json(user);
});

app.listen(port, () => {
  console.log(`dang chay o http://localhost:${port}`);
});
