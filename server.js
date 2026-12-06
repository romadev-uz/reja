const http = require("http");
const mongodb = require("mongodb");

let db;
const connectionString =
  "mongodb+srv://romadevuz_db_user:4Gm9dcts4ZOH6vQe@cluster0.t5pwxrv.mongodb.net/Reja";

mongodb.connect(
  connectionString,
  {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  },
  (err, client) => {
    if (err) console.log("ERROR on connection MongoDB", err);
    else {
      console.log("MongoDB connection succeed");
      module.exports = client;
      const app = require("./app");
      const server = http.createServer(app);
      let PORT = 3000;
      server.listen(PORT, () => {
        console.log(
          `The server is running successfully on port: http://localhost:${PORT}`,
        );
      });
    }
  },
);
