let nextId = 3;

// временные данные (имитация БД)
let articles = [
  { id: 1, title: "First article", content: "Lorem ipsum dolor sit amet." },
  { id: 2, title: "Second article", content: "Another sample article." },
];

function getAll() {
  return articles;
}

function getById(id) {
  return articles.find((a) => a.id === id);
}

function create(data) {
  const article = {
    id: nextId++,
    title: data.title || "Untitled",
    content: data.content || "",
  };

  articles.push(article);
  return article;
}

function update(id, data) {
  const index = articles.findIndex((a) => a.id === id);
  if (index === -1) return null;

  articles[index] = {
    ...articles[index],
    title: data.title || articles[index].title,
    content: data.content || articles[index].content,
  };

  return articles[index];
}

function remove(id) {
  const index = articles.findIndex((a) => a.id === id);
  if (index === -1) return false;

  articles.splice(index, 1);
  return true;
}

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
};
