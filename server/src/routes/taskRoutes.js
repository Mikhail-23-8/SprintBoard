import { Router } from "express";
import mongoose from "mongoose";
import Task from "../models/Task.js";

const router = Router();
const allowed = ["title", "description", "status", "priority", "dueDate"];

function validatePayload(body, partial = false) {
  const keys = Object.keys(body);
  if (!keys.length) return "At least one field is required";
  if (keys.some((key) => !allowed.includes(key))) return "Request contains unsupported fields";
  if (!partial && (typeof body.title !== "string" || body.title.trim().length < 2)) {
    return "Title must be at least 2 characters";
  }
  if (body.title !== undefined && (typeof body.title !== "string" || body.title.trim().length < 2 || body.title.trim().length > 100)) {
    return "Title must be between 2 and 100 characters";
  }
  if (body.description !== undefined && (typeof body.description !== "string" || body.description.length > 1000)) {
    return "Description must be 1000 characters or fewer";
  }
  if (body.status !== undefined && !["todo", "in-progress", "done"].includes(body.status)) return "Invalid status";
  if (body.priority !== undefined && !["low", "medium", "high"].includes(body.priority)) return "Invalid priority";
  if (body.dueDate !== undefined && body.dueDate !== null && (Number.isNaN(Date.parse(body.dueDate)) || typeof body.dueDate !== "string")) {
    return "Due date must be a valid date string or null";
  }
  return null;
}

router.get("/", async (req, res, next) => {
  try {
    const { q, status, priority } = req.query;
    const filter = {};
    if (status && ["todo", "in-progress", "done"].includes(status)) filter.status = status;
    if (priority && ["low", "medium", "high"].includes(priority)) filter.priority = priority;
    if (q?.trim()) filter.$text = { $search: q.trim() };
    const tasks = await Task.find(filter).sort({ createdAt: -1 }).limit(200);
    res.json({ data: tasks });
  } catch (error) { next(error); }
});

router.get("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ error: "Invalid task id" });
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ error: "Task not found" });
    res.json({ data: task });
  } catch (error) { next(error); }
});

router.post("/", async (req, res, next) => {
  try {
    const problem = validatePayload(req.body);
    if (problem) return res.status(400).json({ error: problem });
    const task = await Task.create(req.body);
    res.status(201).json({ data: task });
  } catch (error) { next(error); }
});

router.patch("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ error: "Invalid task id" });
    const problem = validatePayload(req.body, true);
    if (problem) return res.status(400).json({ error: problem });
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true
    });
    if (!task) return res.status(404).json({ error: "Task not found" });
    res.json({ data: task });
  } catch (error) { next(error); }
});

router.delete("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ error: "Invalid task id" });
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ error: "Task not found" });
    res.json({ message: "Task deleted" });
  } catch (error) { next(error); }
});

export default router;
