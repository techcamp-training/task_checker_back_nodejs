require("dotenv").config();
const express = require("express");
const cors = require("cors");
const app = express();
app.use(express.json());
app.use(cors());

const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// ============================
// APIエンドポイント
// ============================

// 全タスクの取得
app.get("/tasks", async (req, res) => {
  try {
    const allTasks = await prisma.task.findMany();
    res.json(allTasks);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "タスクの取得に失敗しました" });
  }
});

// 全ジャンルの取得
app.get("/genres", async (req, res) => {
  try {
    const allGenres = await prisma.genre.findMany();
    res.json(allGenres);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "ジャンルの取得に失敗しました" });
  }
});

// タスクの追加
app.post("/tasks", async (req, res) => {
  try {
    const { name, explanation, deadlineDate, status, genreId } = req.body;
    await prisma.task.create({
      data: { name, explanation, deadlineDate: new Date(deadlineDate), status, genreId },
    });
    const allTasks = await prisma.task.findMany();
    res.json(allTasks);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "タスクの追加に失敗しました" });
  }
});

// ジャンルの追加
app.post("/genres", async (req, res) => {
  try {
    const { name } = req.body;
    await prisma.genre.create({
      data: { name },
    });
    const allGenres = await prisma.genre.findMany();
    res.json(allGenres);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "ジャンルの追加に失敗しました" });
  }
});

// タスクの検索
app.get("/search", async (req, res) => {
  try {
    const { q } = req.query;
    const tasks = await prisma.task.findMany({
      where: {
        name: {
          contains: q,
          mode: "insensitive",
        },
      },
      orderBy: { id: "asc" },
    });
    res.json(tasks);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "タスクの検索に失敗しました" });
  }
});

app.listen(3100, () => {
  console.log("listening on localhost 3100");
});
