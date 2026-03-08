require("dotenv").config();
require("./db");
const express = require("express");
const cors = require("cors");

const router = require("./routes");

const server = new express();
server.use(cors());
server.use(express.json());

server.use(router);

const port = 3000;

server.listen(port, () => {
  console.log("server is running to", port);
});
