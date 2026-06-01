const { log } = require("console");
const express = require("express");
const url = require("url");
const app = express();
app.use(express.json());
const port = 8000;

let users = [
  { id: 1, name: "An", age: 20 },
  { id: 2, name: "B", age: 18 },
];
users.push({ id: 3, name: "vu", age: 22 });

// app.get("/", (req, res) => {
//     res.json("hello word");
// });
app.get("/user", (req, res) => {
  res.json(users);
});

function getNameByAge(userList) {
  for (const u of userList) {
    if (u.age > 18) {
      console.log(u.name);
    }
  }
}

function sumAge(users) {
  let tongAge = 0;
  for (const u of users) {
    tongAge += u.age;
  }
}

function formatUser(users) {
  let nameAge;
  for (const u of users) {
    nameAge = `${u.name} - ${u.age}`;
    console.log(nameAge);
  }
}

app.post("/", (req, res) => {
  const data = req.body;

  if (!data.name || !data.age || data.age < 0) {
    res.json({ error: "Invalid data" });
  } else {
    user.push({ name: data.name, age: data.age });
    res.json(users);
  }
});

app.get("/:id", (req, res) => {
  const data = req.params;
  const user = users.find((u) => u.id == data.id);
  if (user) {
    res.json(user);
  } else {
    res.json({ error: "user not found" });
  }
});

app.put("/update/:id", (req, res) => {
  const dataUpdate = req.body;
  const data = req.params;
  const index = users.findIndex((u) => u.id == data.id);
  if (index !== -1) {
    if (dataUpdate.name) {
      users[index].name = dataUpdate.name;
    }
    if (dataUpdate.age) {
      users[index].age = dataUpdate.age;
    }
    res.json(users);
  } else {
    res.json({ error: "user not found" });
  }
});

app.delete("/delete/:id", (req, res) => {
  const data = req.params;
  const index = users.findIndex((u) => u.id == data.id);
  if (index !== -1) {
    users.splice(index, 1);
    res.json(users);
  } else {
    res.json({ error: "user not found" });
  }
});

app.get("/", (req, res) => {
  const data = req.query;
  const user = users.filter((u) => u.age > data.age);
  if (user) {
    res.json(user);
  } else {
    res.json({ error: "user not found1" });
  }
});
app.listen(port, () => {
  console.log(`dang chay o http://localhost:${port}`);
});
