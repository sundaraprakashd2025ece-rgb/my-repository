
const express = require("express");

const {
    getController,
    postController,
    putController,
    deleteController
} = require("../controllers/egController");

const egRouter = express.Router();

// GET Route
egRouter.get("/", getController);

// POST Route
egRouter.post("/", postController);

// PUT Route
egRouter.put("/", putController);

// DELETE Route
egRouter.delete("/", deleteController);

module.exports = egRouter;
