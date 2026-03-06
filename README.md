🧑‍💻 Job Portal Career Management System

A modern Job Portal Web Application built with React, Vite, Tailwind CSS, and Firebase, where users can browse jobs, filter by criteria, and apply for opportunities. This project demonstrates real-world full-stack concepts like UI design, state management, Firebase integration, and dynamic filtering.

📌 Features

✅ Browse job listings from Firebase Firestore
✅ Filter jobs by:

Job Role

Job Type (Full-time, Part-time, Internship, Remote)

Location (In-Office, Remote, Hybrid)

Experience level

✅ Real-time data fetching from Firebase
✅ Responsive UI using Tailwind CSS
✅ Dynamic job cards with posted date calculation
✅ Clean and scalable React component structure

🛠️ Tech Stack

Frontend:

React.js

Vite

Tailwind CSS

Day.js

Backend / Database:

Firebase Firestore

Tools:

Git & GitHub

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
1️⃣ Clone the repository
git clone https://github.com/nikhilkeshavmali/online-job-portal
cd job-portal

2️⃣ Install dependencies
npm install

3️⃣ Run the project
npm run dev


The app will run at:

http://localhost:5173/

🔥 Firebase Setup

Create a Firebase project

Enable Firestore Database

Add your Firebase config in firebase.config.js

Example:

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

Example job document:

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

🌟 Future Enhancements

🚀 User Authentication (Login/Register)
🚀 Admin panel to add jobs
🚀 Advanced search & sorting
🚀 Apply job feature with resume upload
🚀 Pagination & bookmarking jobs

👨‍💻 Author

Nikhil Mali
Full Stack Developer (React, Django, Firebase)

📧 Email: nikhilmali27103@gmail.com

💻 GitHub: https://github.com/nikhilkeshavmali

🔗 LinkedIn: https://www.linkedin.com/in/nikhilkeshavmali/

⭐ If you like this project, give it a star!
