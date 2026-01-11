import { Router } from "express";
import { readDb, addTask, updateTask, deleteTask } from "../utils/util.js";

const router = Router();

router.get("/tasks", async (req, res) => {
  try {
    res.json({ tasks: await readDb() });
  } catch (e) {
    res.status(500).json({ message: "Failed to read tasks" });
  }
});

router.get("/tasks/:id", async (req, res) => {
  try {
    res.json({ task: await readDb(parseInt(req.params.id)) });
  } catch (e) {
    res.status(500).json({ message: "Failed to read tasks" });
  }
});

router.post("/tasks", (req, res) => {
  try {
    const { title } = req.body;

    if (!title || typeof title !== "string") {
      return res.status(400).json({ message: "Title is required" });
    }

    const newTask = {
      id: Date.now(),
      title: title,
      done: false,
      editMode: false,
    };

    addTask(newTask);
    res.status(200).json(newTask);
  } catch (e) {
    res.status(500).json({ message: "Failed to create task" });
  }
});

router.put("/tasks/:id", (req, res) => {
  try {
    const { title } = req.body;
    updateTask(parseInt(req.params.id), title);
    res.status(200).json({ message: "task updated successfully" });
  } catch (e) {
    res.status(500).json({ message: "task update failed" });
  }
});

router.delete("/tasks/:id", (req, res) => {
  try {
    const updatedDb = deleteTask(parseInt(req.params.id));
    res.json(updatedDb);
  } catch {
    res.status(500).json({ message: "Unable to delete task" });
  }
});

export default router;
