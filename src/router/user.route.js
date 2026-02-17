import { Router } from "express";
import controllerDB from "../controller/users.controller.js";

const router = Router();

router
    .get("/", controllerDB.findAll)
    .get("/:id", controllerDB.findOne)
    .post("/", controllerDB.create)
    .patch("/:id", controllerDB.update)
    .delete("/:id", controllerDB.delete)

export default router;