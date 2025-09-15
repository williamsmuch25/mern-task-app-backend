const express = require("express");
const Task = require("../models/taskModel");
const {
  createTask,
  getTasks,
  getTask,
  deleteTask,
  updateTask,
} = require("../controllers/taskController");
const router = express.Router();

router.route("/").get(getTasks).post(createTask);
router.route("/:id").get(getTask).delete(deleteTask).put(updateTask);
// // create a Task
// router.post("/", createTask);
// // Get/Read Tasks
// router.get("/", getTasks);
// // Get single tasks
// router.get("/:id", getTask);
// // delete task
// router.delete("/:id", deleteTask);
// //updateTask
// router.put("/:id", updateTask);

module.exports = router;
