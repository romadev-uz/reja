console.log("Web Serverni boshlash");

const express = require("express");
// const res = require("express/lib/response");
const app = express();
const http = require("http");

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

const server = http.createServer(app);
let PORT = 3000;
server.listen(PORT, () => {
  console.log(
    `The server is running successfully on port: http://localhost:${PORT}`,
  );
});

//        MongoDB =>   Cluster > Database > Collection > Document
//        MySQL  =>    Cluster > Database > Table > Data
