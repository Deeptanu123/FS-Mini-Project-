 import express from "express";
import cors from "cors";
import fs from "fs";

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5001;

// Route: Get all questions
app.get("/api/questions", (req, res) => {
  try {
    const data = fs.readFileSync("./data/questions.json", "utf-8");
    const questions = JSON.parse(data);
    res.json(questions);
  } catch (err) {
    res.status(500).json({ error: "Failed to load questions" });
  }
});

// Optional: Add new questions
app.post("/api/questions", (req, res) => {
  const { question, answer } = req.body;
  if (!question || !answer)
    return res.status(400).json({ error: "Question and answer required" });

  const data = JSON.parse(fs.readFileSync("./data/questions.json", "utf-8"));
  const newQuestion = { id: data.length + 1, question, answer };
  data.push(newQuestion);
  fs.writeFileSync("./data/questions.json", JSON.stringify(data, null, 2));
  res.status(201).json(newQuestion);
});

app.listen(PORT, () => console.log(`✅ Backend running at http://localhost:${PORT}`));
