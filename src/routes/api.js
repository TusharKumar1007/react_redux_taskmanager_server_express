import { Router } from "express";
import { readDb, addTask } from "../utils/util.js";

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
    res.json({ task: await readDb(Number(req.params.id)) });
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
    res.status(200).json({ message: "saved to db" });
  } catch (e) {
    res.status(500).json({ message: "Failed to create task" });
  }
});


export default router;
