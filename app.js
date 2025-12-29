const express = require("express");
const app = express();
const path = require("path");
const userModel = require("./models/user");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");

app.get("/", (req, res) => {
  res.render("home");
});

app.get("/read", async (req, res) => {
  let allUsers = await userModel.find();
  res.render("cards", { users: allUsers });
});

app.post("/create", async (req, res) => {
  let { image, name, email } = req.body;
  let userCreated = await userModel.create({
    image,
    name,
    email,
  });

  res.redirect("/read");
});

app.get("/edit/:id", async (req, res) => {
  let user = await userModel.findOne({ _id: req.params.id });
  res.render("update", { user });
});

app.post("/edit/:id", async (req, res) => {
  let { image, name, email } = req.body;
  let userUpdated = await userModel.findOneAndUpdate(
    { _id: req.params.id },
    { image, name, email },
    { new: true }
  );
  res.redirect("/read");
});

app.get("/delete/:id", async (req, res) => {
  let userDeleted = await userModel.findOneAndDelete({ _id: req.params.id });
  res.redirect("/read");
});

app.listen(3000, function () {
  console.log("Server Running...");
});
