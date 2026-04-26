const prisma = require("../config/db");
const Joi = require("joi");

const taskSchema = Joi.object({
  name: Joi.string().min(3).max(100).required(),
  description: Joi.string().max(500).optional(),
});

// create task
exports.createTask = async (req, res) => {
  try {
    const { error } = taskSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: "Check your inputs",
      });
    }

    const { title, description } = req.body;
    // const userId = req.user.id;

    const createdTask = await prisma.task.create({
      data: {
        title: title,
        description: description,
      },
    });
    return res.status(200).json({
      success: true,
      message: "Task created",
      createdTask,
    });
  } catch (error) {
    console.log("Create task error: ", error);
    res.status(500).json({
      success: false,
      message: "Failed to create task",
    });
  }
};

// get task data

// update task

// delete task
