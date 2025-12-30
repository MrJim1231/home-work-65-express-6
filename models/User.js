const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    unique: true,
    sparse: true, // Позволяет иметь пользователей без email (если используем username)
    trim: true,
    lowercase: true,
  },
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    enum: ["user", "admin"],
    default: "user",
  },
}, { timestamps: true });

const User = mongoose.model("User", userSchema);

// Вспомогательные методы для совместимости с существующим кодом (чтобы меньше менять контроллеры)
module.exports = {
  // Мы экспортируем саму модель и несколько "статиков" для удобного перехода
  model: User,
  
  async getAll() {
    return await User.find();
  },
  
  async getById(id) {
    return await User.findById(id);
  },
  
  async getByEmail(email) {
    return await User.findOne({ email });
  },
  
  async getByUsername(username) {
    return await User.findOne({ username });
  },

  async create(data) {
    const user = new User({
      email: data.email,
      username: data.username || data.email,
      password: data.password,
      role: data.role || "user",
    });
    return await user.save();
  },

  async update(id, data) {
    return await User.findByIdAndUpdate(id, data, { new: true });
  },

  async remove(id) {
    const result = await User.findByIdAndDelete(id);
    return !!result;
  }
};
