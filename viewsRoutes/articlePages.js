const express = require("express");
const router = express.Router();
const Article = require("../models/Article");

router.get("/", async (req, res, next) => {
  try {
    const articles = await Article.getAll();

    res.render("articles.ejs", {
      title: "Список статей",
      articles,
      theme: req.cookies.theme || "light",
    });
  } catch (error) {
    next(error);
  }
});

router.get("/:articleId", async (req, res, next) => {
  try {
    const article = await Article.getById(req.params.articleId);

    if (!article) return res.status(404).send("Article not found");

    res.render("article.ejs", {
      title: article.title,
      article,
      theme: req.cookies.theme || "light",
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
