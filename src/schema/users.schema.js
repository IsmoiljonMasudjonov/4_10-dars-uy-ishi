import { Schema, model } from "mongoose";

const newUser = Schema({
    name: { type: String, required: true },
    username: { type: String, required: true, unique: true},
    age: { type: Number },
},{
    versionKey: false,
    timestamps: true
});

export default new model("User", newUser);