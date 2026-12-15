console.log("Web Serverni boshlash");
const express = require("express");
// const res = require("express/lib/response");
const app = express();

//  MongoDB call
const db = require("./server").db();
const mongodb = require("mongodb");

//  1: Kirish code
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//  2: Session code
//  3: Views code
app.set("views", "views");
app.set("view engine", "ejs");
app.use("/login", require("./login.routes"));

//  4: Routing code
app.post("/create-item", (req, res) => {
  console.log("user entered /create-item");
  console.log(req.body);
  const new_reja = req.body.reja;
  db.collection("plans").insertOne({ reja: new_reja }, (err, data) => {
    console.log(data.ops);
    res.json(data.ops[0]);
  });
});

//  DELETE POST
app.post("/delete-item", (req, res) => {
  const id = req.body.id;
  db.collection("plans").deleteOne(
    { _id: new mongodb.ObjectId(id) },
    (err, data) => {
      res.json({ state: "success" });
    },
  );
});

//  EDIT POST
app.post("/edit-item", (req, res) => {
  const data = req.body;
  console.log(data);
  db.collection("plans").findOneAndUpdate(
    { _id: new mongodb.ObjectId(data.id) },
    { $set: { reja: data.new_input } },
    (err, data) => {
      res.json({ state: "success" });
    },
  );
});

app.post("/delete-all", (req, res) => {
  if (req.body.delete_all) {
    db.collection("plans").deleteMany(() => {
      res.json({ state: "hamma rejalar o'chirildi" });
    });
  }
});

//
//
//
// STEP 1   =>  So'rov yuboradi '/'ga
app.get("/", function (req, res) {
  console.log("user entered /");
  // STEP 2   =>  So'rovni qabul qiladi va terminalda "user entered /" chiqadi
  db.collection("plans") // STEP 3  =>  Backend databazadan so'raydi
    .find()
    .toArray((err, data) => {
      if (err) {
        console.log(err);
        res.end("something went wrong");
      } else {
        // STEP 4  =>  Backendga natija keldi
        res.render("reja", { items: data }); // STEP 5  =>  datani EJS faylga yuboradi
      }
    });
});

module.exports = app;
//        MongoDB =>   Cluster > Database > Collection > Document > Dataset
//        MySQL  =>    Cluster > Database > Table > Data

//     TCP  =>  Transmission Control Protocol
//     RDBMS  =>  Relational Data Base Managemant System

//   SQL  =>  MySQL, PostgreSQL, MariaDB, Oracle
//   NoSQL  => MongoDB, Firebase, Redis, ElasticSearch

//  SQL < NoSql;  NoSQL === High Aviability && Fast Performance && High Scalability && Easy Replication && Big Data Capacity
//  NoSQL Structures  =>  Key-Value || Wide Column || Document || Graph

//  Key-Value database  =>  HYPERTABLE || Cassandra || APACHE HBASE || accunnulo || Amazon SimpleDB
//  Wide-Column database  =>  Redis || Amazon DynamoDB || riak || AEROSPIKE
//  Document database  =>  MongoDB || MarkLogic || Couchbase ||
//  Graph database  =>  Neo4j || InfiniteGraph
