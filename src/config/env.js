import { config } from "dotenv";
config();

export const envItems = {
    PORT: Number(process.env.PORT),
    MONGO_URI: process.env.MONGO_URI
}