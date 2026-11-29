console.log("Web Serverni boshlash");

const express = require("express"); // call
const app = express(); // bind to another variable
const http = require("http");

// 1: Kirish code
app.use(express.static(`public`)); // Har qanday kelayotgan requestlar uchun public folder ichiga yo'naltiradi
app.use(express.json()); // Kirib kelayotgan datani Json formatidan Object formatiga o'girib beradi
app.use(express.urlencoded({ extended: true })); // Formdan request kelganda server o'ziga oladi agar true bo'lsa bo'lmasa neglet qiladi

// 2: Session code

// 3: Views code
app.set("views", "views");
app.set("view engine", "ejs");

// 4: Routing code

app.get("/", (req, res) => {
  res.end(
    `<div style="display: flex flex-direction: column"><p style="font-size: 30px">Siz home qismidasiz</p><p style="font-size: 30px">Quyidagi pathlar mavjud:</p><p style="font-size: 30px">/gift <br>/contact <br>/about</p></h1>`,
  );
});

app.get("/gift", (req, res) => {
  res.end(`<h1 style="color: red">Siz sovg'alar bo'limidasiz</h1>`);
});

app.get("/about", (req, res) => {
  res.end(`<h1 style="color: blue">Siz about bo'limidasiz</h1>`);
});

const server = http.createServer(app);
let PORT = 3000;
server.listen(PORT, () => {
  console.log(`The server is running on port: localhost:${PORT}`);
});

//    Frontend 2xil usulda quriladi
//   1: Traditional - (BSSR): Backend Side Server Rendering
//   2: Modern - (SPA): Single Page Application
