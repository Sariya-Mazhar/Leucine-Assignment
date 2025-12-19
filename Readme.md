CLEEN Equipment Tracker
 Project Overview

CLEEN is a modern equipment tracking web application designed for pharmaceutical manufacturing environments.
It enables teams to manage equipment details, track cleaning status, and maintain audit readiness through a clean, responsive interface.

The application is built using the MERN stack and demonstrates full-stack development fundamentals including CRUD operations, REST APIs, and responsive UI design.

Tech Stack

Frontend

    React (Vite)

    CSS (custom, responsive)

    Axios

Backend

    Node.js

    Express.js

    MongoDB (Mongoose)

Tools

    MongoDB Compass

    VS Code


▶️ How to Run the Project Locally
1️⃣ Prerequisites

Make sure you have the following installed:

Node.js (v18+ recommended)

MongoDB (local installation or MongoDB Compass)

npm

2️⃣ Clone the Repository


3️⃣ Backend Setup
cd backend
npm install


Create a .env file in the backend folder:

PORT=5040
MONGO_URI=mongodb://127.0.0.1:27017/cleen_equipment


Start the backend server:

npm run dev


Backend will run on:

http://localhost:5040


You can verify it by opening:

http://localhost:5040/api/equipment

4️⃣ Frontend Setup

Open a new terminal:

cd frontend
npm install
npm run dev


Frontend will run on:

http://localhost:5173

5️⃣ Verify Database (Optional)

Open MongoDB Compass

Connect to:

mongodb://127.0.0.1:27017


Database: cleen_equipment

Collection: equipment

Adding, editing, or deleting equipment from the UI will reflect here.

✅ Features Implemented

View equipment list in table format

Add new equipment

Edit equipment using modal dialog

Delete equipment

Search, filter, and sort

Mobile-responsive layout

Clean enterprise-style UI

MongoDB data persistence

⚠️ Assumptions Made

Authentication is not required (as per assignment scope)

Single-user environment (no roles or permissions)

MongoDB is available locally

Data validation handled at basic UI and schema level

No deployment required

🚀 What I Would Improve With More Time

Add authentication & role-based access

Add pagination for large datasets

Add toast notifications for actions

Add unit & integration tests

Improve accessibility (ARIA labels, keyboard navigation)

Add deployment setup (Docker / cloud hosting)

Add audit log history for compliance tracking

🧠 Notes

This project focuses on clean code, clarity, and core full-stack fundamentals, aligned with the assignment requirements.
The UI and UX are intentionally kept simple and enterprise-friendly.

👤 Author

Sariya Mazhar
Software Development Intern Candidate
GitHub: "https://github.com/Sariya-Mazhar"