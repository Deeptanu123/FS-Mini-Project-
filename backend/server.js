import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

const PORT = 5001;

// API: Get all questions
app.get("/api/questions", (req, res) => {
  try {
    const data = fs.readFileSync("./data/questions.json", "utf-8");
    const questions = JSON.parse(data);
    res.json(questions);
  } catch (err) {
    res.status(500).json({ error: "Failed to load questions" });
  }
});

// API: Add new question
app.post("/api/questions", (req, res) => {
  const { question, answer } = req.body;
  if (!question || !answer)
    return res.status(400).json({ error: "Question and answer required" });

  const data = JSON.parse(fs.readFileSync("./data/questions.json", "utf-8"));
  const newQuestion = { id: data.length + 1, question, answer };
  data.push(newQuestion);
  fs.writeFileSync("./data/questions.json", JSON.stringify(data, null, 2));
  res.redirect("/");
});

// FRONTEND: Show questions
app.get("/", (req, res) => {
  const data = fs.readFileSync("./data/questions.json", "utf-8");
  const questions = JSON.parse(data);
  res.render("index", { questions });
});

// FRONTEND: Add question form
app.get("/add", (req, res) => {
  res.render("add-question");
});

app.listen(PORT, () =>
  console.log(`✅ Adaptive Learning Platform running at http://localhost:${PORT}`)
);