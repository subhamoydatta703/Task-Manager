const { Router } = require("express");
const { createTask, getTask, updateTask, deleteTask } = require("../controllers/taskController");
const router = Router();

router.post("/create", createTask);
router.get("/data/:id", getTask);
router.put("/update/:id", updateTask);
router.delete("/delete/:id", deleteTask);

module.exports = router;