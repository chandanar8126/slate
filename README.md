# Slate - Modern Full Stack Blogging Platform

A modern full-stack blogging platform where users can create, edit, manage, and interact with blog posts. Slate provides a clean user experience with authentication, image uploads, likes, comments, bookmarks, and personalized user profiles.

---

## Live Features

### Authentication & Security

* User Registration
* User Login
* JWT Authentication
* Protected Routes
* Secure Password Hashing

### Blog Management

* Create Blog Posts
* Edit Existing Posts
* Delete Posts
* View All Posts
* View Individual Posts
* Responsive Design

### Image Uploads

* Single Image Upload
* Multiple Image Upload
* Local File Storage
* Add Images While Editing
* Remove Existing Images

### Social Features

* Like / Unlike Posts
* Comment on Posts
* Save / Unsave Posts
* User Profiles
* My Posts Dashboard
* Saved Posts Dashboard

---

## Screenshots

### Home Page

![Home Page](./screenshots/home.png)

### Create Post

![Create Post](./screenshots/create-post.png)

### Blog Details

![Blog Details](./screenshots/read-post.png)

### User Profile

![User Profile](./screenshots/profile.png)


---

## Tech Stack

### Frontend

* React.js
* React Router DOM
* Axios
* Tailwind CSS
* React Icons

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* Multer

### Database

* MongoDB Atlas

---

## Project Structure

```text
Slate
│
├── client
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── App.jsx
│   │   └── main.jsx
│
├── server
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── uploads
│   └── app.js
│
├── screenshots
│
└── README.md
```

---

## Installation

### Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/slate.git
cd slate
```

---

### Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=5000
```

Start backend server:

```bash
npm run dev
```

---

### Frontend Setup

```bash
cd client
npm install
npm start
```

Frontend will run on:

```text
http://localhost:3000
```

Backend will run on:

```text
http://localhost:5000
```

---

## API Endpoints

### Authentication

| Method | Endpoint           |
| ------ | ------------------ |
| POST   | /api/auth/register |
| POST   | /api/auth/login    |

### Posts

| Method | Endpoint       |
| ------ | -------------- |
| GET    | /api/posts     |
| GET    | /api/posts/:id |
| POST   | /api/posts     |
| PUT    | /api/posts/:id |
| DELETE | /api/posts/:id |

### User Posts

| Method | Endpoint                 |
| ------ | ------------------------ |
| GET    | /api/posts/user/my-posts |

### Likes

| Method | Endpoint            |
| ------ | ------------------- |
| PUT    | /api/posts/:id/like |

### Comments

| Method | Endpoint               |
| ------ | ---------------------- |
| POST   | /api/posts/:id/comment |

### Bookmarks

| Method | Endpoint            |
| ------ | ------------------- |
| PUT    | /api/posts/:id/save |
| GET    | /api/posts/saved    |

---

## Future Enhancements

* Search Functionality
* Categories & Tags
* Rich Text Editor
* User Following System
* Notifications
* Cloud Storage Integration
* Dark / Light Theme Toggle
* Post Analytics
* Deployment to Production

---

## Author

### Chandana R

Computer Science & Engineering Student

Passionate about:

* Full Stack Development
* Artificial Intelligence
* Software Engineering
* Building Real-World Applications

GitHub: https://github.com/chandanar8126

LinkedIn: https://www.linkedin.com/in/chandana-r-274036331?utm_source=share_via&utm_content=profile&utm_medium=member_ios

---

## License

This project is developed for educational, learning, and portfolio purposes.
