const { Router } = require("express");
const { createTask, getTask, updateTask, deleteTask } = require("../controllers/taskController");
const router = Router();

router.post("/", createTask);
router.get("/:id", getTask);
router.put("/:id", updateTask);
router.delete("/:id", deleteTask);

module.exports = router;