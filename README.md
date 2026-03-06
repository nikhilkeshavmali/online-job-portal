🚀 Job Portal Career Management System

A modern Job Portal Web Application built using React, Vite, Tailwind CSS, and Firebase where users can explore job opportunities, apply filters, and find suitable careers easily.

This project demonstrates real-world frontend + backend integration, including:

Dynamic job listings

Firebase database integration

Search & filtering system

Responsive UI design

🌐 Live Features

✨ Browse job listings from Firebase Firestore
✨ Filter jobs based on multiple criteria
✨ Responsive UI for all screen sizes
✨ Real-time database integration
✨ Clean component-based React architecture

🖼️ Project Preview

(You can add screenshots here later)

/screenshots
   homepage.png
   jobcards.png
   filters.png

Example:

![Homepage](screenshots/homepage.png)
⚡ Features
🔎 Job Filtering System

Users can filter jobs by:

🧑‍💻 Job Role

📍 Location

Remote

Hybrid

In-Office

💼 Job Type

Full Time

Part Time

Internship

📊 Experience Level

📦 Dynamic Job Cards

Each job card displays:

Company Name

Job Title

Skills Required

Experience Level

Job Type

Posted Date

Posted date is dynamically calculated using Day.js.

🛠 Tech Stack
🎨 Frontend

⚛️ React.js

⚡ Vite

🎨 Tailwind CSS

📅 Day.js

🔥 Backend / Database

Firebase

Firestore Database

🧰 Development Tools

Git

GitHub

npm

VS Code

📂 Project Structure
job-portal/
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Header.jsx
│   │   ├── SearchBar.jsx
│   │   ├── JobCard.jsx
│   │
│   ├── firebase.config.js
│   ├── App.jsx
│   ├── main.jsx
│
├── public/
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
⚙️ Installation & Setup
1️⃣ Clone the Repository
git clone https://github.com/nikhilkeshavmali/online-job-portal
2️⃣ Navigate to Project Folder
cd job-portal
3️⃣ Install Dependencies
npm install
4️⃣ Run the Project
npm run dev

App will run at:

http://localhost:5173/
🔥 Firebase Setup
1️⃣ Create Firebase Project

Go to Firebase Console and create a project.

2️⃣ Enable Firestore Database

Navigate to:

Firebase → Firestore Database → Create Database
3️⃣ Add Firebase Configuration

Create firebase.config.js

import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
📊 Firestore Data Format

Example Job Document:

{
  "title": "Frontend Developer",
  "company": "Amazon",
  "jobType": "Full Time",
  "experience": "Fresher",
  "location": "In-Office",
  "skills": ["HTML", "CSS", "React"],
  "job_link": "https://example.com",
  "postedOn": "2023-10-23"
}
🚀 Future Enhancements

🔐 User Authentication (Login / Register)

🧑‍💼 Admin Panel to Add Jobs

📑 Resume Upload Feature

⭐ Bookmark Jobs

📊 Advanced Search & Sorting

📄 Pagination for Large Data

👨‍💻 Author

Nikhil Mali

Full Stack Developer
(React • Django • Firebase)

📧 Email

nikhilmali27103@gmail.com

💻 GitHub

https://github.com/nikhilkeshavmali

🔗 LinkedIn

https://www.linkedin.com/in/nikhilkeshavmali/
⭐ Support

If you like this project:

⭐ Star the repository
🍴 Fork the project
📢 Share with others
