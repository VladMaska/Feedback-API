import express from "express";
import feedbackRoutes from "./routes/feedback";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use("/feedback", feedbackRoutes);

app.listen(PORT, () => {
  console.log(`Feedback API is running at http://localhost:${PORT}`);
});