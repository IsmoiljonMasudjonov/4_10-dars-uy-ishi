import { connect } from "mongoose";
import { envItems } from "./env.js";

export async function connectDB(){
    try {
        await connect(envItems.MONGO_URI);
        console.log("Database connected");
    } catch (error) {
        console.log("Error on connecting to the database", error.message);
    }
}