import express from "express";
import { envItems } from "./config/env.js";
import { connectDB } from "./config/db.js"; 
import router from "./router/index.route.js";

const PORT = envItems.PORT||5000;
const app = express();

app.use(express.json());


await connectDB();

app.use("/app", router);


app.listen(PORT, () => console.log("Server running on port", PORT));