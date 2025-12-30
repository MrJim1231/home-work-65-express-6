# Express MVC Server with JWT, PUG & EJS

Учебный сервер на **Node.js + Express**, реализованный с использованием **MVC-архитектуры**, JWT-авторизации и HTML-шаблонизаторов **PUG** и **EJS**.

Проект демонстрирует работу middleware, REST API, JWT-аутентификации, role-based access control и серверного рендеринга HTML.

---

## ✨ Реализованный функционал

### 🏗 Архитектура

- **MVC-архитектура** с чётким разделением:
  - controllers
  - models (Mongoose / MongoDB Atlas)
  - routes
  - middlewares

### 🧩 Middleware-слой

- логирование HTTP-запросов (`morgan`)
- JWT-аутентификация через **httpOnly cookies**
- role-based access control (доступ к статьям только для `admin`)
- валидация данных пользователя с использованием `Joi`
- работа с cookies (theme)
- глобальный обработчик ошибок (`errorHandler`)

---

## 🔐 Авторизация (JWT)

- JWT генерируется при **регистрации** и **логине**
- JWT сохраняется в **httpOnly cookie**
- доступ к защищённым маршрутам осуществляется через middleware `jwtAuth`
- роль пользователя (`admin`) хранится **внутри JWT**
- проверка прав реализована через middleware `articleAccess`

---

## 🔁 REST API

### Auth

- `POST /api/auth/register` — регистрация пользователя + генерация JWT
- `POST /api/auth/login` — вход пользователя + генерация JWT
- `GET /api/auth/logout` — выход пользователя (очистка cookie)

### Users

- `GET /api/users` — получить всех пользователей
- `GET /api/users/:id` — получить пользователя по ID
- `POST /api/users` — создать пользователя
- `PUT /api/users/:id` — обновить пользователя
- `DELETE /api/users/:id` — удалить пользователя

> Все маршруты `/api/users` защищены JWT.

### Articles (только admin)

- `GET /api/articles`
- `GET /api/articles/:id`
- `POST /api/articles`
- `PUT /api/articles/:id`
- `DELETE /api/articles/:id`

> Доступ разрешён **только пользователям с ролью `admin`**, указанной в JWT.

### Protected

- `GET /api/profile` — защищённый маршрут (доступ только с валидным JWT)

---

## 🖥 HTML-интерфейс

- `/` — главная страница приложения
- `/users` — список пользователей (**PUG**)
- `/users/:userId` — детальная страница пользователя (**PUG**)
- `/articles` — список статей (**EJS**)
- `/articles/:articleId` — детальная страница статьи (**EJS**)

HTML-страницы рендерятся через `res.render(...)` и используют общий CSS (`styles.css`).

---

## 🎨 Статические ресурсы

- `/public/styles.css` — стили для HTML-страниц
- `/public/favicon.ico` — favicon

---

## 📘 Документация API

Swagger UI доступен по адресу:

👉 **http://localhost:3000/docs**

Документация соответствует текущей JWT-реализации (cookie-based auth).

---

## 🚀 Установка и запуск

```bash
npm install
npm start
```

После запуска:
- Сервер: http://localhost:3000
- Swagger: http://localhost:3000/docs

---

## 🗄 База данных (MongoDB Atlas)

В данной версии проекта данные хранятся в **MongoDB Atlas**.

### Настройка подключения:

1. Создайте кластер в [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Создайте файл `.env` на основе `.env.example`.
3. Вставьте вашу строку подключения в переменную `MONGODB_URI`.

### Модели данных (Mongoose):
- **User**: хранит `username`, `email`, `password` (hashed) и `role`.
- **Article**: хранит `title` и `content`.

---

```bash
project/
│
├── server.js                  # основной сервер (Express + JWT + Passport)
├── swagger.js                 # инициализация Swagger UI
├── swagger.yaml               # OpenAPI 3.0 описание API
├── package.json
├── .env                       # переменные окружения (не коммитится)
│
├── config/
│   └── passport.js            # конфигурация Passport (Local Strategy)
│
├── controllers/               # бизнес-логика
│   ├── userController.js
│   └── articleController.js
│
├── middlewares/               # middleware
│   ├── logger.js              # логирование запросов
│   ├── validateUser.js        # Joi-валидация пользователя
│   ├── jwtAuth.js             # JWT middleware (cookie-based)
│   ├── articleAccess.js       # проверка роли admin
│   ├── ensureAuth.js          # Passport middleware (session check)
│   └── errorHandler.js        # глобальный обработчик ошибок
│
├── models/                    # Mongoose модели
│   ├── User.js
│   └── Article.js
│
├── routes/                    # API и auth маршруты
│   ├── indexRoutes.js         # /
│   ├── userRoutes.js          # /api/users (JWT)
│   ├── articleRoutes.js       # /api/articles (JWT + role)
│   ├── themeRoutes.js         # /theme/:theme
│   ├── authRoutes.js          # /api/auth (JWT login/register/logout)
│   ├── profileRoutes.js       # /api/profile (JWT protected)
│   ├── passportAuthRoutes.js  # /auth (Passport session auth)
│   └── protectedRoutes.js     # /protected (Passport protected)
│
├── viewsRoutes/               # HTML-страницы (server-side rendering)
│   ├── userPages.js           # PUG pages
│   └── articlePages.js        # EJS pages
│
├── views/                     # шаблоны
│   ├── index.pug
│   ├── users.pug
│   ├── user.pug
│   ├── articles.ejs
│   └── article.ejs
│
└── public/                    # статические ресурсы
    ├── styles.css
    └── favicon.ico
```

## 🔐 Авторизация и доступ к API

В проекте реализовано **два механизма авторизации**, каждый из которых используется для своей задачи:

- **JWT (cookie-based)** — для REST API
- **Passport + Sessions** — для session-based авторизации и маршрута `/protected`

---

## 🔑 JWT-авторизация (REST API)

### Як працює JWT

- Аутентифікація реалізована за допомогою **JWT**
- JWT **не передається в заголовках**
- JWT зберігається в **httpOnly cookie (`token`)**
- Cookie автоматично відправляється браузером або Postman
- Перевірка токена виконується middleware `jwtAuth`
- Дані користувача (включно з роллю) зберігаються **всередині JWT**

---

### 📌 Доступ до REST API

#### Користувачі (`/api/users`)

- Потрібен **валідний JWT у cookie**
- Доступ дозволений **лише авторизованим користувачам**

#### Статті (`/api/articles`)

- Потрібен **валідний JWT у cookie**
- Додатково перевіряється **роль користувача**
- Доступ дозволений **лише користувачам з роллю `admin`**

> Перевірка ролі виконується middleware `articleAccess`.

---

### ❗ Можливі помилки (JWT)

- `401 Unauthorized` — JWT cookie відсутній або токен невалідний
- `403 Forbidden` — недостатньо прав доступу (роль не `admin`)

---

## 🔐 Passport-авторизація (Sessions)

Passport використовується для демонстрації **session-based авторизації**, відповідно до вимог технічного завдання.

### 🔑 Як працює Passport

- Використовується **Passport Local Strategy**
- Авторизація здійснюється через **email + password**
- Паролі зберігаються у вигляді **bcrypt hash**
- Після успішного логіну створюється **серверна сесія**
- Ідентифікатор сесії зберігається в **httpOnly cookie**
- Cookie має налаштування:
  - `httpOnly: true`
  - `secure: true` (у production)
  - `sameSite: lax`

---
