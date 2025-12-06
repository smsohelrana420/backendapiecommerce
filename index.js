const express = require("express");
require("dotenv").config();
const dbConnection = require("./src/config/dbconfig");
const router = require("./src/route");
const errorHandingMiddleware = require("./src/utils/errorhanding");
const pathnotfound = require("./src/utils/pathnotfound");

const app = express();
const port = process.env.PORT || 4000;

app.use(express.json())

// database connection
dbConnection();
// router middleware
app.use(router)


// page not found middleware
app.use(pathnotfound)

app.use(errorHandingMiddleware)

app.listen(port, () => {
  console.log(`Server is Running Port Number:${port}`);
});
