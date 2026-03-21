# 📝 NoteSUP - Backend

Backend API for the NoteSUP application built using **Node.js, Express.js, and MongoDB**.  
Handles authentication and CRUD operations for notes.

---

## 🚀 Tech Stack

- Node.js
- Express.js
- MongoDB (Atlas / Local)
- Mongoose
- JWT Authentication
- bcrypt.js

---

## ✨ Features

- 🔐 User Authentication (JWT-based)
- 📝 Create Notes API
- 📄 Get All Notes
- ✏️ Update Notes
- ❌ Delete Notes
- 🔒 Protected Routes

---

## 📂 Project Structure


├── models/
├── routes/
├── controllers/
├── middleware/
├── config/
├── server.js


---

## ⚙️ Installation & Setup

```bash
# Clone the repo
git clone https://github.com/harshkali2003/Project-Backend.git

# Go to project folder
cd Project-Backend

# Install dependencies
npm install

# Start server
npm run dev
🔑 Environment Variables

Create a .env file and add:

PORT=5000
MONGO_URI= ******************
JWT_SECRET= *****************
📡 API Endpoints
🔐 Auth Routes
POST /auth/register   -> Register user
POST /auth/login      -> Login user
📝 Notes Routes
GET    /notes/get        -> Get all notes
POST   /notes/create     -> Create note
PUT    /notes/update/:id -> Update note
DELETE /notes/delete/:id -> Delete note
🧪 Testing

Use tools like:

Postman
Thunder Client

👨‍💻 Author

Harsh Vardhan

GitHub: https://github.com/harshkali2003
⭐ Support

If you like this project, give it a ⭐ on GitHub!
