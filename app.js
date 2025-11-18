const express = require("express");
const app = express();
const port = process.env.PORT || 3000;

const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date(),
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date(),
  },
];
app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");

app.use(express.static("public"));

app.get("/", (req, res) => {
  res.render("index", { messages: messages });
});
app.get("/new", (req, res) => {
  res.render("form");
});

app.get("/details/:index", (req, res) => {
  const index = parseInt(req.params.index);
  const message = messages[index];

  if (!message) {
    return res.status(404).send("Message not found");
  }

  res.render("details", { message });
});

app.post("/new", (req, res) => {
  messages.push({
    text: req.body.text,
    user: req.body.author,
    added: new Date(),
  });
  res.redirect("/");
});
app.post("/delete/:index", (req, res) => {
  const index = parseInt(req.params.index);
  if (index >= 0 && index < messages.length) {
    messages.splice(index, 1);
  }
  res.redirect("/");
});
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
