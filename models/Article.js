const mongoose = require("mongoose");

const articleSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  content: {
    type: String,
    required: true,
  },
}, { timestamps: true });

const Article = mongoose.model("Article", articleSchema);

module.exports = {
  model: Article,

  async getAll() {
    return await Article.find();
  },

  async getById(id) {
    return await Article.findById(id);
  },

  async create(data) {
    const article = new Article({
      title: data.title || "Untitled",
      content: data.content || "",
    });
    return await article.save();
  },

  async update(id, data) {
    return await Article.findByIdAndUpdate(id, data, { new: true });
  },

  async remove(id) {
    const result = await Article.findByIdAndDelete(id);
    return !!result;
  }
};
