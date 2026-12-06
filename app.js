console.log("Web Serverni boshlash");
const express = require("express");
// const res = require("express/lib/response");
const app = express();

//  MongoDB call
const db = require("./server").db();

//  1: Kirish code
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//  2: Session code
//  3: Views code
app.set("views", "views");
app.set("view engine", "ejs");

//  4: Routing code
app.post("/create-item", (req, res) => {
  //  TODO: code with db here
});

app.get("/", (req, res) => {
  res.render("reja");
});

module.exports = app;
//        MongoDB =>   Cluster > Database > Collection > Document
//        MySQL  =>    Cluster > Database > Table > Data
