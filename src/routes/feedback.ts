import { Router } from "express";
import { Feedback } from "../types/Feedback";
import { v4 as uuidv4 } from "uuid";

const router = Router();

const feedbacks: Feedback[] = [];

router.get("/", (req, res) => {
  res.json(feedbacks);
});

router.post("/", (req, res) => {
  const { message } = req.body;
  if (!message || typeof message !== "string") {
    return res.status(400).json({ error: "Message is required and must be a string." });
  }

  const newFeedback: Feedback = {
    id: uuidv4(),
    message,
    date: new Date().toISOString(),
  };

  feedbacks.push(newFeedback);
  res.status(201).json(newFeedback);
});

router.delete("/:id", (req, res) => {
  const { id } = req.params;
  const index = feedbacks.findIndex(f => f.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Feedback not found." });
  }

  feedbacks.splice(index, 1);
  res.status(204).send();
});

export default router;