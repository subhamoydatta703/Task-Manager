const prisma = require("../config/db");
const Joi = require("joi");

const taskSchema = Joi.object({
  title: Joi.string().min(3).max(100).required(),
  description: Joi.string().max(500).optional(),
  completed: Joi.boolean().optional(),
});
const updateTaskSchema = Joi.object({
  title: Joi.string().min(3).max(100).optional(),
  description: Joi.string().max(500).optional(),
  completed: Joi.boolean().optional(),
}).min(1);

// create task
exports.createTask = async (req, res) => {
  try {
    const { error } = taskSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: error.details[0].message,
      });
    }

    const { title, description, completed } = req.body;
    // const userId = req.user.id;

    const createdTask = await prisma.task.create({
      data: {
        title: title,
        description: description,
        completed: completed,
      },
    });
    return res.status(201).json({
      success: true,
      message: "Task created",
      createdTask,
    });
  } catch (error) {
    console.error("Create task error: ", error);
    res.status(500).json({
      success: false,
      message: "Failed to create task",
    });
  }
};

// get task data

exports.getTask = async (req, res) => {
  try {
    const taskId = Number(req.params.id);
    if (!taskId || isNaN(taskId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Task Id",
      });
    }
    const existingTask = await prisma.task.findUnique({
      where: { id: taskId },
    });
    if (!existingTask) {
      return res.status(404).json({
        success: false,
        message: "Task not found or you don't have access",
      });
    }

    return res.status(200).json({
      success: true,
      existingTask,
    });
  } catch (error) {
    console.error("Get task error: ", error);
    res.status(500).json({
      success: false,
      message: "Failed to get task",
    });
  }
};

// update task

exports.updateTask = async (req, res) => {
  try {
    const { error, value } = updateTaskSchema.validate(req.body, {
      stripUnknown: true,
    });
    if (error) {
      return res.status(400).json({
        success: false,
        message: error.details[0].message,
      });
    }

    const taskId = Number(req.params.id);
    if (!taskId || isNaN(taskId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Task Id",
      });
    }

    const updatedTask = await prisma.task.update({
      where: { id: taskId },
      data: value,
    });

    return res.status(200).json({
      success: true,
      message: "Task updated",
      task: updatedTask,
    });
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }
    console.error("Update task error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// delete task

exports.deleteTask = async (req, res) => {
  try {
    const taskId = Number(req.params.id);
    if (!taskId || isNaN(taskId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Task Id",
      });
    }

    const deletedTask = await prisma.task.delete({
      where: {
        id: taskId,
      },
    });

    return res.status(200).json({
      success: true,
      message: "Task deleted",
    });
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }
    console.error("Delete task error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
