// controllers/articleController.js
const Article = require("../models/Article");

// GET /articles
exports.getAll = (req, res) => {
  const articles = Article.getAll();
  res.json({ code: 200, data: articles });
};

// GET /articles/:articleId
exports.getById = (req, res) => {
  const id = Number(req.params.articleId);
  const article = Article.getById(id);

  if (!article) {
    return res.status(404).json({ code: 404, message: "Article not found" });
  }

  res.json({ code: 200, data: article });
};

// POST /articles
exports.create = (req, res) => {
  const article = Article.create(req.body);
  res
    .status(201)
    .json({ code: 201, message: "Article created", data: article });
};

// PUT /articles/:articleId
exports.update = (req, res) => {
  const id = Number(req.params.articleId);
  const updated = Article.update(id, req.body);

  if (!updated) {
    return res.status(404).json({ code: 404, message: "Article not found" });
  }

  res.json({ code: 200, message: "Article updated", data: updated });
};

// DELETE /articles/:articleId
exports.remove = (req, res) => {
  const id = Number(req.params.articleId);
  const success = Article.remove(id);

  if (!success) {
    return res.status(404).json({ code: 404, message: "Article not found" });
  }

  res.json({ code: 200, message: "Article deleted" });
};
