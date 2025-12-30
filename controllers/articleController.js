// controllers/articleController.js
const Article = require("../models/Article");

// GET /articles
exports.getAll = async (req, res, next) => {
  try {
    const articles = await Article.getAll();
    res.json({ code: 200, data: articles });
  } catch (error) {
    next(error);
  }
};

// GET /articles/:articleId
exports.getById = async (req, res, next) => {
  try {
    const id = req.params.articleId;
    const article = await Article.getById(id);

    if (!article) {
      return res.status(404).json({ code: 404, message: "Article not found" });
    }

    res.json({ code: 200, data: article });
  } catch (error) {
    next(error);
  }
};

// POST /articles
exports.create = async (req, res, next) => {
  try {
    const article = await Article.create(req.body);
    res.status(201).json({ code: 201, message: "Article created", data: article });
  } catch (error) {
    next(error);
  }
};

// PUT /articles/:articleId
exports.update = async (req, res, next) => {
  try {
    const id = req.params.articleId;
    const updated = await Article.update(id, req.body);

    if (!updated) {
      return res.status(404).json({ code: 404, message: "Article not found" });
    }

    res.json({ code: 200, message: "Article updated", data: updated });
  } catch (error) {
    next(error);
  }
};

// DELETE /articles/:articleId
exports.remove = async (req, res, next) => {
  try {
    const id = req.params.articleId;
    const success = await Article.remove(id);

    if (!success) {
      return res.status(404).json({ code: 404, message: "Article not found" });
    }

    res.json({ code: 200, message: "Article deleted" });
  } catch (error) {
    next(error);
  }
};
