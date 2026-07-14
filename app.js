import express from "express";
import cors from "cors";
import bodyParser from "body-parser";

import "./config/database.js";

import installRoutes from "./routes/installRoutes.js";
import productRoutes from "./routes/productRoutes.js";

const app = express();

const port = 3000;

app.use(cors());

app.use(bodyParser.urlencoded({
    extended: true
}));

app.use(express.static("public"));

//  routes
app.use(installRoutes);
app.use(productRoutes);

app.listen(port, () => {

    console.log(`Server running on port ${port}`);

});