console.log("Web Serverni boshlash");

const express = require("express");
const app = express();
const http = require("http");

// 1: Kirish code
app.use(express.static(`public`));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 2: Session code
// 3: Views code
app.set("views", "views");
app.set("view engine", "ejs");

// 4: Routing code
app.post("/create-item", (req, res) => {
  console.log(req);
  res.json({ test: "success" });
});
//    post - ma'lumotni o'zi bilan olib kelib databasega yozadi

app.get("/", (req, res) => {
  res.render("harid");
});
//    get - databasedan ma'lumotni olish / o'qish uchun ishlatiladi

const server = http.createServer(app);
let PORT = 3000;
server.listen(PORT, () => {
  console.log(`The server is running on port: localhost:${PORT}`);
});

//    Frontend 2xil usulda quriladi
//   1: Traditional - (BSSR): Backend Side Server Rendering
//   2: Modern - (SPA): Single Page Application
